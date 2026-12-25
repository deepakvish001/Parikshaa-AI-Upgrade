## Samasya

**Listed rooms visit karne ke liye kam se kam walks batao, desk par ek free wapsi ke saath.**

```text
Input   Output
7 2     6
1 2
2 3
3 4
2 5
5 6
1 7
4 6
```

Rooms 4 aur 6 ke raaste me paanch corridors hain. Unme sabse lamba path 4 aur 6 ko jodta hai aur 4 corridors ka hai, to cost 10 - 4.

## Samasya samjho

- Sirf desk aur listed room ke beech wale corridors ki zaroorat hoti hai.
- Cart use sirf room 1 le jaati hai, kahin aur nahi.
- Kahin bhi khatam karna matlab aakhri raasta wapas nahi chalna.

> **Note:** Jo corridor kisi listed room tak nahi jaata, use chalna kabhi faydemand nahi.

## Hal tak pahuncho

### Example 1: ek gehra fork

Desk se corridors ki line 1, 2, 3 lo, aur 3 se latke do rooms 4 aur 5, dono listed. Chaar corridors zaroori hain. Sabse lamba path 3 corridors ka hai, desk se 4 tak, to cost 8 - 3 = 5.

**Kyun ye example?** Dono rooms ka zyadatar raasta common hai, to cart madad nahi karti, chahe wo sabse gehre do rooms hain.

### Brute force

Room, visited rooms ka set aur cart use hui ya nahi, in par search sirf kuch rooms ke liye chalta hai.

### Optimal

Zaroori corridors ki ginti `E` maano. Cart se pehle wali walk `a` par aur baad wali `b` par khatam hoti hai. Desk se do raaston me se sirf ek par wala corridor ek baar chalta hai. Dono par wala do baar, aur kisi par nahi wala bhi do baar. To cost `2E - dist(a, b)` hai. Ise chhota karne ke liye zaroori hisse ka sabse lamba path lo. Sabse gehre rooms se upar aao, har room ke liye neeche ka sabse lamba raasta rakho, aur har room par do raaste jodo.

## Code likho

Input padho, `fewestWalks` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:ward-round-with-one-free-ride-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: do sabse gehre rooms ki depths jodna, jisme common hissa gina jaata hai jo kuch nahi bachata.

**Poochho ki har corridor kitni baar chalta hai, to sahi sire khud dikh jaate hain.**
