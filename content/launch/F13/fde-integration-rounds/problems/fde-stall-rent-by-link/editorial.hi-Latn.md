## Idea

Reminders calendar ka kaam lagte hain: "aaj due minus 3 hai to bhejo". Ye us pehli subah tak chalta hai jab scheduler nahi chala. Isliye ye mat poochho ki *kya aaj wo din hai?* balki ***kaun sa step aa chuka hai, aur aakhri kaun sa bheja tha?*** Phir chhooti hui subah, doosra run aur fail text, teeno ek hi comparison se theek ho jaate hain.

## Kadam-dar-kadam

**1. Din ek number hai.** Dono dates UTC midnight ki tarah padhi jaati hain, isliye fark hamesha poore dino ka hota hai.

```js
const daysAfter = (due, today) => (Date.parse(today) - Date.parse(due)) / 86_400_000;
```

**2. Sabse naya step.** `[-3, 0, 3].findLastIndex((day) => day <= days)` -1, 0, 1 ya 2 deta hai. Ye `rent.step` se bada ho to ek text bhejna hai, do kabhi nahi, chahe kitni bhi subah chhooti hon.

**3. Step tab note karo jab text ja chuka ho.** `sendText` error throw karta hai, isliye uske baad ki line sirf success par chalti hai. `failed` wale stall ka purana step bana rehta hai, aur kal ka run use phir paa leta hai.

**4. Bhejte waqt ka amount.** Har event `left` ko ghataata hai. Jisne ₹2,500 me se ₹1,000 de diye, use 1500 dikhna chahiye. Log texts par bharosa karenge ya nahi, ye ek line tay karti hai.

**5. Event: raw body, signature, id.** Isi kram me. Jis event ki signature sahi nahi, use parse bhi nahi karna. Amount ghatane se pehle id note hoti hai.

**6. Runs ek ke baad ek.** Run texts ka wait karta hai, aur us beech doosra run shuru ho sakta hai. Ek process ke liye wo promise kaafi queue hai jisme pichhla run rakha hai.

## Aam galtiyan

- `days === -3 || days === 0 || days === 3`: ek subah chhooti, ek reminder hamesha ke liye gaya.
- Saare khule steps bhej dena. Jise ek minute me teen texts milte hain wo office ko phone karta hai.
- Poore loop par ek hi `try`: stall 7 ka phone galat, aur stall 8 se 400 ko kuch nahi pata.

## Ant me kya bolna hai

Do processes hon to memory wali queue kaafi nahi: step ko database me claim karna padega. Aur main customer se poochhunga ki text kis waqt ke baad ja sakta hai. Subah 5 baje ka run code ke liye sahi hai, logon ke liye galat.

[[code-tabs]]
