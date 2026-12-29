## Idea

Time limit **hamara intezaar** khatam karta hai, **unka kaam** nahi. Request ja chuki hai, aur billing use ek second baad poora kar sakta hai. Isliye timeout ke baad do nahi, teen states hote hain: billed, not billed, not known. Jo program "not known" ko "failed" bana deta hai, wo counter se dobara button dabwaata hai, aur aise hi ek tray ke do bill ban jaate hain.

Baaki isi se nikalta hai: jo pata nahi wo sach bolo, aur pata karne ka sasta raasta do. Poochhna jitni baar chaho safe hai; order karna nahi.

## Ek-ek kadam

**1. Limit poore jawab par hai.** Jawab ke do hisse hote hain, head aur body, aur head aate hi `fetch` poora ho jaata hai. Dono ke liye ek signal:

```js
const answer = await fetch(url, { ...options, signal: AbortSignal.timeout(BILL_MS) });
return { status: answer.status, body: await answer.json() };
```

Apna timer `fetch` ke turant baad band kar diya, to beech me ruka hua jawab counter ko phir jama dega.

**2. Saaf na "not known" nahi hai.** `409` me billing ne order padha aur mana kiya. Counter turant kuch aur offer kar sakta hai. `500` ya tooti line aisa kuch nahi kehti: shaayad girne se pehle bill likha ja chuka tha.

**3. Apne number se sawaal.** `ref` counter kuch bhi bhejne se pehle banata hai, isliye bill ka number pata na hone par bhi hum uske baare me poochh sakte hain. Use `encodeURIComponent` se likho, warna `C7&118` asal me `C7` ke baare me poochhta hai, aur jo bill hai uske liye counter `not billed` sunta hai.

**4. Sawaal bhi slow ho sakta hai.** Wo bhi usi raaste, usi function se, usi limit ke saath jaata hai.

## Aam galtiyan

- Timeout ke baad khud dobara koshish karna. Ye tabhi sahi hai jab doosri taraf repeat ko pehchaanti ho.
- `504` ke saath "Order failed": chhota hai, aur aadhi baar galat.

## Customer se kya kahoge

"Screen ab kuch seconds baad batati hai ki use pata nahi, aur ek button dobara poochhta hai. Billing agar har `ref` ek hi baar maane, to hum khud repeat kar sakte hain: ye unki list me daalwa dijiye."

## Poora solution

[[code-tabs]]
