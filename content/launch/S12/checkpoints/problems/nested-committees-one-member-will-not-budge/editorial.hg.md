## Samasya

**Nested committees ka vote sabse kam badlav se ulta karo, tab bhi jab ek member mana kare.**

```text
Input           Output
2(1,0,2(0,0))   0 1
                1 2 1 1
```

Bahari committee ke paas ek yes hai aur use do chahiye. Sabse sasta raasta no vote wala akela member hai, cost 1. Uske bina chhoti committee ko palatna padega, cost 2. Kisi aur ke mana karne se kuch nahi badalta.

## Samasya samjho

- Committee ka vote tabhi badalta hai jab usse abhi sehmat kaafi items badlein.
- Asehmat item ko badalna kabhi madad nahi karta.
- `-1` ka matlab hai ki mana karne wala member har raaste me zaroori tha.

> **Note:** Mana karne se abhi ka koi vote nahi badalta. Bas kuch costs badi ho jaati hain.

## Hal tak pahuncho

### Example 1: do committees ek aisi committee ke neeche jise ek chahiye

`1(2(0,0),3(0,0,0))` lo. Dono committees ki cost 2 aur 3 hai, bahari ko ek chahiye, to jawab 2. Pehli ka member mana kare: uski cost namumkin, doosri se 3. Doosri ka member mana kare: jawab 2 hi rehta hai.

**Kyun ye example?** Isse dikhta hai ki replacement upar wali committee se bhi aa sakta hai.

### Brute force

Har mana karne wale member ke liye poora tree dobara solve karo. 50000 members par ye arabon steps hain.

### Optimal

Neeche se upar, committee apne jaisa vote dene wale items ko cost se sort karke zaroorat bhar saste leti hai. Agla sabse sasta yaad rakho. Upar se neeche motion ka jawab `min(x, T) + C` likho, jahan `x` item ki nayi cost hai. Cost f wale chosen item ke liye committee ki cost `min(x, spare) + total − f` hai, aur ye parent ke roop me fit ho jaata hai. Jo chosen nahi, wo jawab nahi badalta.

## Code likho

Input padho, `lockedChanges` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:nested-committees-one-member-w-run]]

Time complexity O(len + m log m) hai aur extra space O(len) hai.

Aam galti: sirf sabse paas wali committee ka spare item use karna.

**Sabse chhoti values ke jod me ek mehengi ho jaaye to sirf agli sabse chhoti uski jagah le sakti hai.**
