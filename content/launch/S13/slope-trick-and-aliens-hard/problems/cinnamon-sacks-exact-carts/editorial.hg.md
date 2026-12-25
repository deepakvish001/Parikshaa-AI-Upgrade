## Samasya

**Line ko theek `k` hisson me kaato, har ek me kam se kam `least` bore, taaki loads ke squares ka sum sabse chhota ho, aur hisse print karo.**

```text
Input           Output
7 3 2           129
6 2 3 1 3 1 3   2 2 3
```

Bhaari bora 1 agle ke saath jaata hai, load 8. Baaki loads 4 aur 7 hain. Squares ka sum 129 hai.

## Samasya samjho

- Ek hissa padosi boron ka ek tukda hai, aur kram fixed hai.
- `k · least > n` hi ek impossible case hai.
- Koi bhi best loading chalegi.

> **Note:** Khaali bore bahut si loadings ko barabar kar dete hain.

## Hal tak pahuncho

### Example 1: do bhaari bore saath me

`least = 2` ke saath 0, 0, 9, 9, 0, 0 lo. Do gaadiyan 9 aur 9 le jaati hain: ghisaai 162. Teen gaadiyon ko 0, 18, 0 lena padta hai: ghisaai 324. Zyada gaadiyan buri hain, isliye karib -162 ki fees hi teen tak le jaati hai.

**Kyun ye example?** Isse dikhta hai ki fees negative ho sakti hai.

### Brute force

Gaadiyon aur boron ki table, har aakhri gaadi ke saath, `k · n^2` steps leti hai, karib 10^12.

### Optimal

Har gaadi par fees ho to ginti khuli hai, aur lines ki ek queue linear time me sabse sasti loading dhoondh leti hai. Sabse kam ghisaai gaadiyon ki ginti me convex hai, isliye binary search fees dhoondh leta hai. Barabari ko gaadiyon ki ginti se todo, ek baar sabse kam aur ek baar sabse zyada ki taraf. Agar `k` beech me hai, to `few` ki koi gaadi `many` ki usse milti gaadi ko dhak leti hai. Wahan dono ke baaki hisse badal lo. Squares ke liye do nayi gaadiyan milkar do purani se zyada nahi ghistin, isliye judi hui loading sabse sasti hai, aur usme `k` gaadiyan hain.

## Code likho

Input padho, `loadCarts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:cinnamon-sacks-exact-carts-run]]

Time complexity O(n log S), S is the square of the total weight hai aur extra space O(n) hai.

Aam galti: mili hui fees ki loading print kar dena aur umeed karna ki usme `k` gaadiyan hongi.

**Do sabse saste plans jo ek doosre ko kaatte hain apne baaki hisse badal sakte hain, isliye unke beech ki har ginti mil jaati hai.**
