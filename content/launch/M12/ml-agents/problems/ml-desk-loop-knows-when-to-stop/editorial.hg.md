## Samasya

**Chaar limits ki har setting ke liye batao ki wahi trip kahan rukti hai, kyun, aur kitna laga.**

```text
Input            Output
1                done 5 70 25
5 5 4            money 2 30 10
7 9 7 9 7        steps 3 40 15
10 20 10 20 10   time 2 35 15
5 5 5 5 5        same 2 30 10
9 100 100 2
9 100 12 2
3 100 100 2
9 35 100 2
9 100 100 1
```

Chauthi setting mein do steps 30 seconds lete hain. Teesre ko 10 aur chahiye, par 5 hi bache hain, isliye wo 35 par kat jaata hai aur uske 5 rupaye diye hue rehte hain.

## Samasya samjho

- Paisa step se pehle jaancha jaata hai, samay step ke dauraan bhi.
- Kata hua step paid hai par done nahi.
- Repeats sirf window ke andar gine jaate hain, isliye purana call maaf hai.

> **Note:** Asal mein repeats ki limit aksar pehle lagti hai: bhatka hua helper wahi cheez phir poochta hai.

## Hal tak pahuncho

### Example 1: ek step par do limits

Steps 5 seconds lete hain aur 2 rupaye ke hain. `T` 12 aur `M` 4 par do steps 10 seconds aur 4 rupaye par khatam hote hain. Teesra samay se kat jaata, par paise ka sawaal shuru hone se pehle aata hai: kaaran `money` hai, 10 seconds ke saath.

**Kyun ye example?** Isse dikhta hai ki kaatna ek step ki jaanch mein sabse aakhir mein aata hai.

### Brute force

Har setting ke liye trip dobara chalao. 20,000 steps aur 12,000 settings par ye 240 million chakkar ho sakte hain.

### Optimal

Har limit ka akele ek pehla mana kiya step hai. Samay aur paise ke liye wo running sums mein `np.searchsorted` aur `side="right"` se milta hai. Repeats ke liye calls ko sliding window se ek baar gino aur running maximum lo, wo bhi sorted hai. Chaaron mein sabse chhota step hi rukne ki jagah hai. Phir us step par sawaal apne kram mein poocho; koi haan na kahe to step kata tha, isliye uska daam jodo.

## Code likho

Input padho, `replay` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + q log n) hai aur extra space O(n + q) hai.

Aam galti: Paisa step ke baad jaanchna. Tab limit sabse mehnge call se hi tootti hai.

**Har limit se akele poocho, phir sabse pehle wali ko bolne do.**
