## Samasya

**Har user ko up servers me sabse bade score wale par rakho, aur hilne wale users ke naam batao.**

```text
Input        Output
12           moved nobody
up amla      moved nobody
up imli      moved nobody
up kaju      kaju
visit asha   imli
visit ravi   kaju
visit john   moved asha john
down kaju    imli
visit asha   amla
visit john   imli
visit ravi   moved asha john
up kaju      kaju
visit asha
```

`asha` aur `john` `kaju` par rehte hain. Wo down hota hai to dono alag servers par jaate hain, har ek apne agle best par. `ravi` `imli` par hai aur use kuch pata nahi chalta. `kaju` lautta hai to wahi 2 users wapas aate hain.

## Samasya samjho

- Har user ka saare servers ka apna kram hai, jo scores se banta hai. Wo kabhi nahi badalta.
- User ka server is kram ka pehla server hai jo up hai.
- Jawab sirf isse tay hota hai ki abhi kaun up hai, pehle kya hua usse nahi.

> **Note:** Balancers ko users ki koi table baantni nahi padti. Servers ki same list wale do balancer same jawab dete hain.

## Hal tak pahuncho

### Example 1: 3 servers, 1 user

`u` ke scores `a` ke saath 50, `b` ke saath 90 aur `c` ke saath 70 hain. Sab up: `b`. Ab `a` down: phir bhi `b`, koi nahi hilta. `b` down: `c`. `a` up: 50 to 70 se kam hai, phir bhi `c`. `b` up: 90 jeetta hai, wapas `b`.

**Kyun ye example?** 4 me se sirf 2 badlaav user ko hilate hain, theek wahi jo user ke apne best server ko chhoote hain.

### Brute force

Har badlaav par har user ka server do baar nikalo, pehle aur baad me, saare servers par. Sahi hai, par ye un hazaaron users se bhi poochta hai jinhe badlaav chhoo nahi sakta.

### Optimal

Har known user ke server ki dict rakho, pehli visit ke kram me. `down` khoye hue server ke users nikalta hai aur sirf unhe phir chunne deta hai. `up` har user ke 2 scores milata hai: naye server ka aur abhi wale ka. Score aur naam ko ek pair me rakho, taaki barabari har jagah ek hi tarah tay ho.

## Code likho

Ek `Sticky` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(u) per up, O(u + v · s) per down with v users on the lost server hai aur extra space O(u + s) hai.

Aam galti: Hash ka servers ki ginti se modulo lena. 4 servers se 3 bachein to 4 me se lagbhag 3 users hilte hain, aur theek servers ke carts bhi khote hain.

**Server ke jaane ka asar sirf uske apne users par ho, aur wo baaki sab servers me fail jaayein.**
