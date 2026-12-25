## Samasya

**m turns khelo, har baar kisi sire se card lo, aur card guna multiplier ka sabse bada total nikaalo.**

```text
Input    Output
3 3      32
5 -2 8
3 2 1
```

Pehle 8, phir 5, phir -2 lene se 24 + 10 - 2 = 32 milte hain, aur siron ka koi aur kram isse bada nahi.

## Samasya samjho

- Sirf sabse left wala ya sabse right wala card le sakte ho.
- Multiplier turn ka hai, card ka nahi.
- Theek `m` turns khelne hain, isliye majboori me kharab card bhi lena pad sakta hai.

> **Note:** Abhi ka bada score doosre sire ke peeche chhupe bahut bade card ko rok sakta hai.

## Hal tak pahuncho

### Example 1: chhote card ke peeche ek bada card

Cards 6 1 100 5 aur multipliers 1 1 10 lo. Greedy 6, phir 5, phir 100 guna 10 leta hai, jo 1011 hai. Pehle 5 aur phir 6 lene se bhi yahi milta hai, par pehle 6 aur phir 1 lene se 100 khulta hai aur 6 + 1 + 1000 = 1007 banta hai. Yaani chhote picks ka kram total badal deta hai.

**Kyun ye example?** Isse dikhta hai ki chhote cards sirf bade card tak raasta banane ke liye uthaye jaate hain, isliye har choice ko aage dekhna padta hai.

### Brute force

Har turn par left aur right dono card try karo. Har turn me 2 choice hain, to 1500 turns par raaste gine bhi nahi ja sakte.

### Optimal

`turn` turns ke baad agar `left` cards left se gaye, to `turn - left` right se gaye. Isliye do numbers se poori table tay ho jaati hai. Us state ka best do choices me se bada hai: left card lo, ya right card lo. Turns ko aakhri se pehle tak bharo. Ek array kaafi hai, kyunki `best[left]` sirf khud aur agla cell padhta hai.

## Code likho

Input padho, `bestScore` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-quiz-cards-from-either-run]]

Time complexity O(m^2) hai aur extra space O(m) hai.

Aam galti: right card dhoondhte waqt cards ki ginti ki jagah turns ki ginti use karna. Tab line ka galat sira dikhta hai.

**Dono siron se khaate ho to left se kitna khaya ye gino, right sira apne aap pata chal jaata hai.**
