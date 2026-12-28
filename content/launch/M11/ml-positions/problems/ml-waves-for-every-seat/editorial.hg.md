## Samasya

**Aisi table bharo jisme har seat ki ek row hai aur columns ka har joda ek angle ka sine aur cosine rakhta hai.**

```text
Input       Output
1           0.000000 1.000000 0.000000 1.000000
3 4 0 100   0.841471 0.540302 0.099833 0.995004
            0.909297 -0.416147 0.198669 0.980067
```

`d = 4` aur base 100 ho to divisors 100 ki power 0 aur 100 ki power 1/2 hain, yaani 1 aur 10. Seat 1 se sin 1, cos 1, sin 0.1 aur cos 0.1 milte hain.

## Samasya samjho

- `d` columns mein sirf `d/2` speeds hain, kyunki ek joda angle baant leta hai.
- `start` sirf seats ko khiskata hai, aur kuch nahi.
- Seat kitni bhi door ho, har value -1 aur 1 ke beech rehti hai.

> **Note:** In rows ko training nahi chahiye aur koi aakhri seat nahi hai, isliye lamba text bas unhi leharon par aage padhta jaata hai.

## Hal tak pahuncho

### Example 1: ek seat haath se

`d = 4`, base 16 aur seat 8 lo. Divisors 1 aur 4 hain, to angles 8 aur 2 hue. Row hai sin 8 = 0.989, cos 8 = -0.146, sin 2 = 0.909, cos 2 = -0.416.

**Kyun ye example?** Isse dikhta hai ki doosra joda pehle se chaar guna dheere chalta hai.

### Brute force

Seats aur jodon par do loops, andar ek sine aur ek cosine. Jawab sahi hai aur steps bhi utne hi hain, par har step dheeme Python mein chalta hai.

### Optimal

Seats ko `(n, 1)` aur divisors ko `(d/2,)` shape do. NumPy dono ko phaila deta hai aur division se saare angles milte hain, shape `(n, d/2)`. Unke sine columns 0, 2, 4, ... mein aur cosine 1, 3, 5, ... mein do ke step se likho.

## Code likho

Input padho, `seat_waves` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n·d) hai aur extra space O(n·d) hai.

Aam galti: Power mein odd column ka apna number daal dena. Tab jode ka sine aur cosine alag speed se lehraate hain aur joda, joda nahi rehta.

**Do columns ka ek angle, aur har agla joda aur dheere lehraata hai.**
