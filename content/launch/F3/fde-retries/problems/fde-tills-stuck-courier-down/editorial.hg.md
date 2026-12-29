## Samasya

**Courier band ho to counters ko lambe wait se bachao, aur ek hi call se pata karo ki wo kab wapas aaya.**

```text
Input
1
{"limit": 2, "rest": 20, "calls": [[0, 5, 0], [6, 5, 500], [12, 1, 200], [31, 1, 200], [33, 1, 200]]}

Output
{"refused": [2], "waited": 12}
```

Breaker second 11 par open hota hai, jab doosri failure pata chalti hai, 6 par nahi jab wo call shuru hui. 20 ka rest 31 par khatam hota hai, aur 31 wali call hi trial ho sakti hai.

## Samasya samjho

- Breaker sirf results se seekhta hai, isliye jo calls chal rahi hain wo ruktin nahi.
- `404` counter ke liye bura jawab hai par courier ke baare mein achhi khabar.
- Fail hui trial call ke baad ek hi failure phir open karne ko kaafi hai, `limit` kuch bhi ho.

> **Note:** "Closed" matlab "calls jaati hain", ye zyadatar logon ko ajeeb lagta hai, customers ko bhi. Bijli ka taar socho: closed circuit mein current chalta hai. Dukaan se baat karte waqt "calls ruki hain" kaho, "breaker open hai" nahi.

## Hal tak pahuncho

### Example 1: achhe time ki ek dheemi call

`limit` 1, `rest` 5. Call 0 second 2 par fail hoti hai aur breaker open hota hai. Call 2 second 7 par trial hai. Second 10 par call 1 fail hoti hai, jo 1 par gayi thi. Use chhod diya jaata hai; trial 13 par achha jawab deta hai aur breaker closed ho jaata hai.

**Kyun ye example?** Purani khabar wale rule ke bina breaker 10 par phir open ho jaata, jabki achha jawab raste mein hai.

### Brute force

Sab kuch diary mein likho aur har ask par phir padho. 2000 chalti calls par ye bees lakh tak baar dekhna hai, aur breaker har price ke aage khada hai.

### Optimal

State, lagataar failures, pichhli baar open hone ka second aur kitni baar open hua, ye rakho. `ask` wo number call ke saath rakhta hai. `result` pehle use milata hai: alag number matlab purani khabar. Phir achha result closed karta hai, aur failure ginti badhati hai ya, half-open ho to, turant open karti hai.

## Code likho

Ek `Breaker` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) for each ask and result hai aur extra space O(n) hai.

Aam galti: Kisi bhi achhe result par closed kar dena. Mushkil se pehle shuru hui call beech mein achhi khatam hoti hai, aur baarah counter phir daud padte hain.

**Result par yakeen karne se pehle poocho ki wo kis time ka hai.**
