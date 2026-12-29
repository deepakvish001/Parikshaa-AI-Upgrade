## Idea

Ek database ke andar "dono ya kuch nahi" transaction hota hai. Do companies ke beech aisa kuch nahi hota. Bachta hai **kadamon ka silsila, har ek ka wapsi ka raasta**: pehla karo, doosra karo, aur doosra na ho to pehla wapas lo. Ise saga kaha jaata hai. Teen sawaal ise safe banate hain:

1. Kis kram me? Jo kadam wapas ho sakta hai wo pehle.
2. Doosra kadam sach me fail hua, ya sirf uska jawab kho gaya?
3. Aur wapsi ka raasta bhi band ho to? Tab kisi insaan ko pata chalna chahiye.

## Ek-ek kadam

**1. Har call ka ek hi tarah ka result.** `call` kabhi throw nahi karta; tooti line ka status `0` hai. Isliye sale ki kahani upar se neeche padhi ja sakti hai, har line ke aas-paas `try` ke bina.

**2. Khaane ka kya hua, use naam do.** Ant do nahi, char hain: bill, finished, no bill, not known. `orderMeal` pata karta hai kaun sa, aur route uske baad hi faisla leta hai.

```js
const found = await call(`${BILLING_URL}/bills?ref=${encodeURIComponent(ref)}`);
if (found.status !== 200) return "not known";
```

`500` ya tooti line ke baad hum dobara order nahi karte, dekhte hain. Dekhna muft hai; doosra order doosra khaana ho sakta hai.

**3. "Not known" ka matlab "na" nahi.** Dekhna bhi fail ho to bill ho sakta hai. Seat wapas de di to ek family ke paas paid khaana hoga aur kursi nahi, bilkul wahi jo Diwali par hua. Isliye seat rehti hai, jawab `202` hai, "maan liya, poora nahi hua", aur case list me jaata hai.

**4. Wapas lena bhi fail ho sakta hai.** Isliye doosri koshish. Wahan `404` achhi khabar hai: pehle `DELETE` ne kaam kar diya tha, bas jawab kho gaya. Jo ise failure ginta hai wo staff ko aisi seat dhoondhne bhejta hai jo khaali hai.

**5. Jawab se pehle list.** Jawab dene se pehle `addToMendList` ka intezaar karo. Beech me program ruk jaaye to jo list likhi hi nahi gayi wo kisi ke kaam ki nahi.

## Aam galtiyan

- `if (!billed.ok) await giveBack()`: `409` ke liye sahi, khoye hue jawab ke liye galat.
- Wapsi ke aas-paas khaali `catch {}`. Wahi gyarah seats hain.
- Pehle billing: tab kuch aisa ho chuka hai jo wapas nahi hota, aur seat ja chuki ho sakti hai.

## Customer se kya kahoge

"Kharaab ghante me kuch sales kisi insaan ka intezaar karengi, aur list bataati hai kaun si aur kyun. Billing agar bill cancel kar sakta, to ye list aur chhoti ho jaati."

## Poora solution

[[code-tabs]]
