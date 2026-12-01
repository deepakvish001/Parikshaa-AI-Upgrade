**Kadam 1** hai problem samajhna: statement padho aur use apne shabdon me wapas bolo. Pehle 4 sawaalon ke jawab do.

- **Input:** kya aata hai, aur kis roop me?
- **Output:** theek-theek kya chhapna hai?
- **Constraints:** har value kitni badi ho sakti hai? Kya wo 0, negative ya repeat ho sakti hai?
- **Sample:** kya sample output aapki samajh se milta hai? Haath se nikaal kar dekho.

Ye raha is chapter ka chalta hua udaharan.

**Even-sum pairs.** Aapko n integers a_1, ..., a_n milte hain. Wo pairs i < j gino jinme a_i + a_j even hai. 1 ≤ n ≤ 2 · 10^5 aur |a_i| ≤ 10^9.

Apne shabdon me: "Har 2 alag positions lo, left wali pehle, aur even total wale pairs gino." Ab details saaf dikhti hain. Ek pair ek hi baar ginta hai. Koi number khud se pair nahi banata. Values negative ho sakti hain.

**Limits padh kar complexity chuno.** Lagbhag 10^8 simple steps 1 second me chalte hain:

| n kitna tak | lagbhag 1 second me kya chalega |
|---|---|
| 10 se 12 | O(n!), saare orders |
| 20 se 25 | O(2^n), saare subsets |
| 500 | O(n³) |
| 5000 | O(n²) |
| 2 · 10^5 se 10^6 | O(n log n) ya O(n) |
| 10^9 aur zyada | O(log n) ya O(1), ek formula |

n = 2 · 10^5 par har pair jaanchna lagbhag 2 · 10^10 steps hai: bahut zyada dheema. To aakhri tareeka O(n) ya O(n log n) hona chahiye. Jawab khud n(n - 1)/2 tak, lagbhag 2 · 10^10, pahunch sakta hai, jo 32-bit `int` me fit nahi hota. Count ko 64 bits chahiye.

> **Note:** Apne shabdon wala problem aur target complexity file ke upar comment me likho. Isme 30 second lagte hain.
