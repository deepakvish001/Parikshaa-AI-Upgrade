## Samasya

**Har duty ke liye wo duty dhoondo jo uske end par ya baad me sabse jaldi shuru ho.**

```text
Input   Output
4       -1 3 4 4
50 60
10 30
30 45
46 46
```

Kram me starts 10, 30, 46, 50 hain, duties 2, 3, 4, 1 ke. Duty 1, 60 par khatam hoti hai, saare starts ke baad, to -1. Duty 2, 30 par khatam hoti hai jo duty 3 ka start hai. Duty 3, 45 par khatam hoti hai aur pehla start jo chhota nahi wo 46 hai. Duty 4, 46 par khatam hoti hai jo uska apna start hai.

## Samasya samjho

- Duty numbers book ke hisaab se hain, time ke nahi.
- Theek end par shuru hona chalta hai.
- Saare starts alag hain, to best duty ek hi hoti hai.

> **Note:** Sirf starts me search hoti hai. Ends bas wo values hain jinhe hum dhoondte hain.

## Hal tak pahuncho

### Example 1: mile-jule kram wali book

Duties (8, 9), (2, 3), (3, 8) lo. Starts kram me: 2, 3, 8, numbers 2, 3, 1 ke saath. End 9 ke liye koi start itna bada nahi, to -1. End 3 ke liye pehla start jo 3 se kam nahi wo 3 hai, duty 3. End 8 ke liye 8 hai, duty 1. Jawab -1 3 1 hai.

**Kyun ye example?** Book ka kram time ke kram se alag hai, do ends kisi start se theek milte hain, aur ek duty ki koi agli duty nahi.

### Brute force

Har duty ke liye saari duties scan karo aur fit hone wala sabse chhota start yaad rakho. 40000 duties par ye 1.6 billion checks hain.

### Optimal

Start aur duty number ke pairs banao aur start se sort karo. End `x` ke liye range `low` se `high` rakho. Beech wala start `x` se chhota ho to beech tak sab bahut jaldi hai, `low` uske aage le jao. Warna `high` ko beech par lao. Jab dono milein, `low` pehla start hai jo `x` se chhota nahi. Wo aakhri pair ke aage ho to `-1`, warna wahan rakha number.

## Code likho

Input padho, `nextDuty` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-next-duty-after-this-o-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: sorted list ki position ko jawab dena. Sawaal duty book wala number maangta hai.

**Original numbers ke saath ek baar sort karo, phir har sawaal range aadhi karke nipatao.**
