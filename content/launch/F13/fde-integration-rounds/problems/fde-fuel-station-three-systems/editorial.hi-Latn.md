## Idea

Is page ke teen kaam hain jo aasani se ulajh jaate hain: "main theek hoon" kehne ke teen tareekon ko ek haan ya na me **badalna**, **yaad rakhna** (kitni baar fail, kab se), aur **kam poochhna**. Teeno ko alag jagah rakho to har ek kuch hi lines ka hai.

## Kadam-dar-kadam

**1. Har company ka ek haan ya na.** Table teen chhote functions ban jaati hai. Gauge tab bhi `200` deta hai jab uska status `"fail"` hai, aur board ka server zinda hai chahe board khud ek ghante se chup ho. Isliye har baar content dekho.

**2. Jo bhi toot sakta hai uske liye ek lapetne wala.**

```js
const well = (check) => check().catch(() => false);
```

Isse `Promise.all` kabhi reject nahi hota, aur teeno results saath aate hain.

**3. Do numbers wali yaad.** Har system ke liye lagataar fail asks aur `since` rakho. Achha ask ginti 0 kar deta hai. `works` matlab `failures < 2`. `since` tabhi badalta hai jab `works` pehle se alag ho; warna "9:30 se" ghadi ke saath khisakta rehta, aur koi company ko bata nahi paata ki kab shuru hua.

**4. Sirf jawab nahi, poochhna bhi share karo.** Aam cache apna result tab likhta hai jab jawab aa chuke hon. Usse pehle ke 50 milliseconds me 40 screens use khaali paati hain, aur saari 40 poochhti hain. Isliye time aur **promise** poochhna shuru hote hi rakhe jaate hain:

```js
if (now() - askedAt >= 30_000) {
  askedAt = now();
  asking = askAll(askedAt);
}
await asking;
```

**5. Page bas ek aur nazaara hai.** `GET /` wahi function use karta hai jo `/status`. Khud alag se poochhta to companies se do guna baar poochha jaata, aur dono alag cheezein dikha sakte the.

## Aam galtiyan

- Timer jo hamesha har 30 seconds me poochhta rahe, raat me bhi jab koi dekh nahi raha. Is customer ke liye tab poochhna kaafi hai jab koi dekhe.
- Pehli failure hi dikha dena. Highway par mobile network kabhi-kabhi jawab kho deta hai; ek hafte ke jhoothe alarm ke baad page koi nahi padhta.
- Cabin ki screen par `ECONNRESET` likhna. Attendant ko chahiye "Take cash or UPI."

## Ant me kya bolna hai

"Lagataar do" ki keemat ye hai ki asli failure 30 seconds tak der se dikhti hai, aur tabhi jab koi dekhe. Ye khul kar bolo aur customer ko chunne do.

[[code-tabs]]
