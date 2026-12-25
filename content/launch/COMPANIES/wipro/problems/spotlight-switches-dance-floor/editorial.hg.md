## Samasya

**Uchhalti spotlight ke saath chalo jo lamps badalti hai, phir on lamps gino.**

```text
Input    Output
3 4 5    3 2 2
1 1 SE
0000
0000
0000
```

Paanch moves me chaar alag tiles aati hain. Ek par do baar aaye, to sirf teen lamps on rehte hain.

## Samasya samjho

- `way` upar neeche aur left right ka step deta hai.
- Deewar sirf wahi step ulta karti hai jo floor se bahar le jaata.
- Mudne me koi move kharch nahi hota.

> **Note:** Jis tile par even baar aaye, wo waisi hi rehti hai jaisi shuru me thi.

## Hal tak pahuncho

### Example 1: ek baar me ek deewar

3 rows aur 5 columns lo, start `(3,2)`, direction `SE`. Row 4 nahi hai, to `S` ban jaata hai `N`, aur light `(2,3)` par jaati hai. Phir `(1,4)`. Ab row 0 nahi hai, to wo neeche mudkar `(2,5)` par jaati hai.

**Kyun ye example?** Har baar sirf row mudti hai; column right chalta rehta hai.

### Brute force

Row position har 2(r-1) moves me dohraati hai, aur column har 2(c-1) me. To har position move number se nikaal sakte ho, aur baad me visits gin sakte ho.

### Optimal

Position aur `+1` ya `-1` ke do steps rakho. Har `t` move me agli row aur agla column alag alag check karo aur zaroorat ho to wo step ulta karo. Chalo, aur lamp ko `1 - value` se badlo. Ant me grid jodo. Ye zyada se zyada karib 700000 simple operations hain.

## Code likho

Input padho, `spotWalk` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:spotlight-switches-dance-floor-run]]

Time complexity O(t + r · c) hai aur extra space O(r · c) hai.

Aam galti: sirf ek deewar aane par dono steps ulte kar dena.

**Do alag directions matlab do alag checks.**
