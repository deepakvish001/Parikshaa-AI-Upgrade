## Samasya

**Har prefix ka jawab taiyaar list se do, chahe ginti ghatti rahe aur phrases kabhi bhi block ho jaayein.**

```text
Input                  Output
17                     none
2 3 100 3              holi-geet hori
holi-geet holee-geet   holi-geet hori
hori                   hori
bihu bihoo             bihu
search 5 holee-geet
search 6 holi-geet
search 7 hori
search 8 bihoo
ask h
build 10
ask ho
search 20 hori
search 20 hori
ask ho
block holi-geet
ask ho
ask bihoo
```

Do spellings ek hi ginti me judti hain, isliye 10 par `holi-geet` aage hai. `hori` ki do aur searches nahi dikhtin, kyunki uske baad koi `build` nahi. Block dikhta hai, aur turant.

## Samasya samjho

- Ranking dheema hissa hai aur thoda purana chal sakta hai, isliye wo pehle se hota hai.
- "Ise mat dikhao" purana nahi chal sakta, isliye wo padhte waqt dekha jaata hai.
- Ginti phrase ki hoti hai. Spellings sirf us tak le jaati hain.

> **Note:** Neeche round karke do baar aadha karna 2 ke ek shift ke barabar hai, isliye ginti tab tak ruk sakti hai jab tak koi use dekhe nahi.

## Hal tak pahuncho

### Example 1: teen periods tak akeli chhodi hui ginti

`period` 10 lo. `kajri` 0 par 5 baar search hota hai aur period 0 me 5 likha jaata hai. 35 ka build period 3 me hai: 5 >> 3 = 0, isliye phrase kisi list me nahi. 10, 20 ya 30 par kisi ko uske paas jaana nahi pada.

**Kyun ye example?** 20 lakh phrases hon, to har naye period par sabko aadha karne wala job un gaanon ke liye writes ki bheed hoga jo kisi ko nahi chahiye.

### Brute force

Har request par saare phrases dhoondho aur sort karo. Ek letter ke baad ye lagbhag poora store hai, baar baar, jab koi intezaar kar raha hai.

### Optimal

Har ginti ko uske period ke saath rakho. `build` me ginti ko aaj tak lao, ek baar sort karo, aur best se neeche chalte hue har phrase ko uske prefixes ki lists me daalo jab tak unme `keep` na ho jaayein. `suggest` me blocked chhodo aur `k` par kaato. Har phrase ke prefixes ka set doubles rokta hai.

## Code likho

Ek `Suggestions` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(keep) per suggest hai aur extra space O(prefixes × keep) hai.

Aam galti: Blocked phrases ko agle build par chhod dena. Desk ke har test me lists sahi dikhti hain, aur phrase kai minute tak hazaaron screens par rehta hai.

**Dheemi ranking pehle se karo, par zaroori sawaal padhne ke pal me poocho.**
