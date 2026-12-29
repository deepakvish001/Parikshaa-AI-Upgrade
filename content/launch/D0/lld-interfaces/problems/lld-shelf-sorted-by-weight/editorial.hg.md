## Samasya

**Alag alag classes ke objects ko ek chhote interface se kram mein lagao, aur wazan badalne par bhi sahi raho.**

```text
Input              Output
6                  book rice soda
sack rice 2        rice
parcel book 700
crate soda 3 500
names
parcel lamp 2000
heaviest
```

Wazan 2000, 700 aur 2000 hain. Book sabse halki hai. Rice aur soda barabar hain, aur rice pehle add hua tha.

## Samasya samjho

- `grams()` chhupata hai ki wazan kaise nikla: rakha hua number, kilo guna 1000, ya bottles aur crate.
- "Is waqt ka" matlab pehle padha hua wazan purana ho sakta hai.
- Barabari ke liye add hone ka kram chahiye, isliye wo shelf ke paas bacha rehna chahiye.

> **Note:** Sort ko ek hi class ki cheezein nahi chahiye. Use ek sawaal chahiye jiska jawab sab de sakein.

## Hal tak pahuncho

### Example 1: teen cheezein aur ek nal

800 ka parcel, 500 ki balti aur 600 ka parcel add karo. Kram hai balti, 600, 800. Balti mein 300 daalo, ab wo 800 ki hai. Kram ab hai 600, pehla parcel, balti.

**Kyun ye example?** Balti us parcel ke barabar ho jaati hai jo usse pehle add hua tha, jabki pichhle jawab mein balti uske aage thi.

### Brute force

Har class ki alag list rakho aur teeno ko milao. Phir har method saari classes jaanta hai, aur balti ke liye koi jagah nahi.

### Optimal

`Shelf` `Weighed` cheezon ki ek list rakhti hai aur usme sirf jodti hai. `names()` stable sort se sorted copy banata hai, jo barabar cheezon ko list ke kram mein chhodta hai. `heaviest()` list par chalta hai aur sirf zyada wazan par apni pasand badalta hai, isliye barabari mein pehla jeetta hai.

```text
          «interface»
            Weighed  <------------- Shelf
          name, grams    0..*       add, names, heaviest
      ^      ^      ^      ^
      |      |      |      |
   Parcel   Sack  Crate  Bucket (the program's, its weight changes)
```

## Code likho

Ek `Shelf` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) for names, O(n) for heaviest hai aur extra space O(n) hai.

Aam galti: `names()` ke andar shelf ki apni list ko sort karna. Jawab sahi dikhta hai, par ek sawaal ne shelf badal di, aur agli barabari ke liye add hone ka kram kho gaya.

**Sawaal poochhne se object waisa hi rehna chahiye jaisa tha.**
