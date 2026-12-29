## Samasya

**Kitaab ki ek copy banao jo jaanti ho ki kiske paas hai aur kitni baar bahar gayi.**

```text
Input          Output
7              lent
add c1 godan   asha
lend c1 asha   asha
holder c1      -
back c1        lent
holder c1      2
lend c1 ravi
times c1
```

Asha ko copy milti hai aur `back` uska naam return karta hai. Uske baad holder `-` hai, aur Ravi ke lene se ginti 2 ho jaati hai.

## Samasya samjho

- `title` kabhi nahi badalta. `holder` aur ginti badalte hain, aur unhe sirf `lend` aur `giveBack` badalte hain.
- Jo `lend` mana hua wo kuch nahi badalta: na naya holder, na ginti.
- Ek title ki do copies ka naam ek hai, par wo do objects hain.

> **Note:** Jo state ek cheez ki hai wo usi ek object mein rehti hai.

## Hal tak pahuncho

### Example 1: hostel ki do ek jaisi istri

Istri 1 Kabir ko, istri 2 Neha ko. Kabir istri 1 phir maangta hai aur mana ho jaata hai. Neha istri 2 wapas laati hai. Ab istri 1 Kabir ke paas hai aur istri 2 khaali; dono ek ek baar gayi.

**Kyun ye example?** Istriyan ek jaisi dikhti hain, phir bhi har ek ki apni kahaani hai.

### Brute force

Program mein title se reader tak ki ek table rakho. Har title ki ek copy ho to sahi hai. Doosri copy aate hi table mein sirf ek reader ki jagah hai, aur koi nahi bata sakta ki kaunsi copy wapas aayi.

### Optimal

Constructor har object ko apna title, holder aur ginti deta hai. `lend` pehle jaanchta hai aur phir dono field saath badalta hai; `giveBack` purana naam bachata hai, jagah khaali karta hai aur naam return karta hai. Program chaahe jitni copies rakhe, use niyam jaanne ki zaroorat nahi.

```text
   the program ---------> Book    (one object for each copy)
   sticker -> copy  0..*  - title
                          - holder    a reader, or "-" on the shelf
                          - lent      how often it really went out
                          + lend(reader)  -> true / false
                          + giveBack()    -> the reader who had it
                          + holder(), timesLent(), title()
```

## Code likho

Ek `Book` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) for a call hai aur extra space O(1) for a copy hai.

Aam galti: Badalne wala data class par rakhna: `static` field, ya class body mein likhi dictionary. Ek object theek chalta hai, aur doosra pehle wale ka reader dikhata hai.

**Har field se poocho: ye sabka hai, ya sirf is ek ka?**
