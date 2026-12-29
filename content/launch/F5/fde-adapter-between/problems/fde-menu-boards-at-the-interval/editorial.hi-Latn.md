## Idea

Cache likhna aasaan hai aur galat likhna bhi, kyunki wo ek aise sawaal ka jawab deta hai jo kisi ne zor se poochha nahi: **sach kitna purana ho sakta hai?** Yahan do jawab hain. Board ke liye ek minute se farak nahi padta. Aur billing down ho to das minute purana menu kaale board se kahin achha hai, bas wo naya hone ka dikhaava na kare.

Isliye har outlet ke liye char cheezein rakho: pichla achha menu, uske aane ka time, kab tak billing ko chhodna hai, aur wo sawaal jo abhi raaste me hai.

## Ek-ek kadam

**1. Sirf achha jawab menu aur uske time ko chhuta hai.** Failure par `restUntil` badlo, aur kuch nahi. Jo failure par time phir se set karta hai, taaki sawaal ruk jaayein, usne purane menu ko jawaan bana diya, aur 30 minutes kabhi khatam nahi hote.

**2. Sabke liye ek sawaal.** Chalis boards ek hi pal me wahi purana menu paate hain. Pehla sawaal shuru karta hai aur uska promise shelf par rakh deta hai; baaki us promise ka intezaar karte hain:

```js
kept.asking ??= ask(outlet, kept).finally(() => (kept.asking = null));
```

`asking` ko dekhne aur set karne ke beech koi `await` nahi hai, isliye beech me koi aa nahi sakta. Baad me promise hataana zaroori hai, failure ke baad bhi, warna phir koi board kabhi nahi poochhega.

**3. Failure ke baad aaraam.** Iske bina failure ke waqt har request us system se ek sawaal ban jaati hai jo khada hone ki koshish kar raha hai. Iske saath billing har outlet ke liye ek minute me char baar humein sunta hai, aur boards turant memory se jawab paate hain.

**4. Faisla ek baar, ant me.** Poochha ho ya na poochha ho, age ek hi jagah dekhi jaati hai: bahut purana to `502`, warna menu, aur ek minute se upar ho to `old`. Success, aaraam aur failure ko alag branches nahi chahiye.

**5. Limit achhi taraf ki hai.** 60 seconds abhi bhi fresh hai aur 30 minutes abhi bhi dikhta hai, isliye comparison `>` hai.

## Aam galtiyan

- Failure ko, ya notice wale page ko, menu ki tarah rakh lena.
- Saare outlets ka ek aaraam: Indore ki gadbad se Bhopal ka board purana ho jaata hai.
- Wo time likhna jab sawaal gaya tha, na ki jab jawab aaya.

## Customer se kya kahoge

"Boards par daam ek minute tak peeche ho sakte hain. Billing down ho to boards aadha ghanta chalte rehte hain aur humein bata dete hain. Aapke liye aadha ghanta theek hai?" Ye number unka faisla hai, hamara nahi.

## Poora solution

[[code-tabs]]
