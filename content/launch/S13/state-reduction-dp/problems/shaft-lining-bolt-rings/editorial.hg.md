## Samasya

**Shaft ko sections se line karo, har ek upar wale ka multiple, sabse kam kharche me.**

```text
Input       Output
6 4         15
3 4 9 5
8 6 7 1 9
```

4 metre ke upar 2 metre: 4 + 5 aur 6 ka joint, kul 15. 4 ke neeche 2 wala kram sasta hai par allowed nahi.

## Samasya samjho

- Rule sirf seedhe pados ko dekhta hai, par multiple aage chalta hai: har length apne neeche ki saari lengths ko divide karti hai.
- Joint depth ka hota hai, length ka nahi.
- Lengths `k` par rukti hain, shaft `n` par.

> **Note:** 1 metre ke sections wala plan hamesha hota hai.

## Hal tak pahuncho

### Example 1: das metre

10 metre lo, aur pehla section 4 ka ho. Neeche ke 6 metre 4 ke multiples ka jod hone chahiye, jo impossible hai. Pehla section 2 ka ho to bache 8 metre 2 + 2 + 4, 4 + 4 ya 8 ho sakte hain.

**Kyun ye example?** Koi choice bottom se bahut pehle hi bekaar ho sakti hai.

### Brute force

Depth aur pichhli length yaad rakho. Ye 100000 · 20000 tak pairs hain, aur har ek ke kai agle sections.

### Optimal

Neeche se dekho. Agar bachi hui saari lengths `L` ke multiples hain, to bache metres `t · L` hain. To kaam ke pairs sirf har number ke divisors hain, kul karib `n · ln n`. `best(L, t)` sabse neeche ke `t · L` metres ki sabse sasti lining hai, `L` ke multiples se. `L = k` se 1 tak jao. Pehle un primes `p` par `best(pL, t / p)` ka minimum lo jo `t` ko divide karte hain. Isme wo saare plans aa jaate hain jinka upar wala section `L` se lamba hai. Phir theek `L` ka upar wala section try karo: uski price, joint aur `best(L, t - 1)`. Jawab `best(1, n)` hai.

## Code likho

Input padho, `leastLining` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:shaft-lining-bolt-rings-run]]

Time complexity O(n · log n · log log n) hai aur extra space O(n · log k) hai.

Aam galti: har depth ke liye sirf sabse sasta plan rakhna. Uski aakhri length neeche sab kuch rok sakti hai.

**Pucho ki bacha hissa kaisa hona chahiye, aur zyada tar states gayab ho jaate hain.**
