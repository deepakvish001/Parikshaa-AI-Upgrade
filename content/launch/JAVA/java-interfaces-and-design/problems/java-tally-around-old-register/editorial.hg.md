## Samasya

**Jis register mein pehle se naam hain, us par warden har diya gaya roll kaise gine?**

```text
Input        Output
2 3          yes 3 1 3
4 9          2 5 3 5
add 5        yes 4 3 4
many 2 6 7
remove 4
```

Purane register mein shuru mein `4` aur `9` hain. `5` jodna pehli try hai. Array `6 7` do aur laata hai, isliye `tries()` `3` hai. `4` hatane se size badalta hai, tries nahi.

## Samasya samjho

- Har command ke baad naye object aur `old` ka size ek jaisa hona chahiye.
- Roll mana ho jaaye tab bhi try ginti hai.
- `remove` aage diya jaata hai aur kabhi nahi ginta.

> **Note:** wrap karne se pehle daale gaye rolls tries nahi hain.

## Hal tak pahuncho

### Example 1: repeat wala array

Purane register mein roll `2` ho. `2 3 3` ke saath `addAll` call karo. Wrapper pehle apne counter mein `3` jodta hai, phir array register ko deta hai. Sirf ek `3` andar jaata hai, to result `1`, size `2` aur tries `3` hain. `old.size()` bhi `2` hai.

**Kyun ye example?** isse diye gaye aur liye gaye rolls ka farak saaf dikhta hai.

### Brute force

Apni class mein doosra set rakho aur har badlav purane mein bhi copy karo. Extra memory lagti hai, aur dono sets alag ho sakte hain.

### Optimal

Composition use karo: `TallyRegister` mein ek field diye gaye `Register` ko point karta hai, aur har method usko aage deta hai. Subclass ye kaam nahi kar sakti, kyunki wo ek naya, khaali register hoti, purana wala nahi. Aur khatra bhi hai: `addAll` `add` ko call karta hai, to dono override methods mein ginne se do baar ginta. Wrapper bahar hai, isliye andar ki calls usse nahi guzartin.

## Code likho

Ek `TallyRegister` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total rolls) hai aur extra space O(1) extra hai.

Aam galti: naya register bana kar rolls copy karna, jiske baad `old` badalta hi nahi.

**Jo object pehle se hai usmein behaviour jodna ho to inherit nahi, wrap karo.**
