## Samasya

**Kai librarians kai kai shelves kaise lock karen ki kabhi hamesha ke liye na atken?**

```text
Input           Output
4 3             W ok
W 2 1 3 2 0 1   T false
T 1 3 2 0 3     T true
T 1 3 2 0 2     2 2 1 1
```

Pehla round chalta hai jabki dono lists mein shelf 1 hai. Doosre mein shelf 3 kisi aur ke paas hai, to `tryWork` chhod deta hai. Teesre mein dono shelves free hain.

## Samasya samjho

- `ids` kisi bhi order mein aate hain, aur lock karne ka order aap chunte ho.
- `tryWork` jab `false` bole to koi lock peeche na chhode.
- Sab ke liye ek lock safe hai par bahut mota: alag jobs saath chalni chahiye.

> **Note:** deadlock ke liye gola chahiye, har thread ek lock pakde aur agle ka wait kare.

## Hal tak pahuncho

### Example 1: do lists, ulte order

Librarian A ko `[2, 0]` chahiye, B ko `[0, 2]`. Jaise likha waise lock karo to A 2 leta hai, B 0, aur dono hamesha rukte hain. Sort karo to dono pehle 0 maangte hain. Ek ko milta hai, doosra khaali haath wahin rukta hai, to pehla 2 bhi le kar kaam khatam karta hai aur chhod deta hai.

**Kyun ye example?** sabka order ek ho to wait kabhi gola nahi banata.

### Brute force

Poori library ke liye ek lock rakho. Teen lines hain aur deadlock nahi, par shelf 0 ki job shelf 7 wali ko rokti hai, jo task mein mana hai.

### Optimal

`ids` ki copy sort karo. `work` mein ek ek shelf par `lock()` call karo aur gino; `finally` block mein utne hi unlock karo, naya pehle. `tryWork` wahi hai `tryLock()` ke saath, pehli mana par `false`; `finally` phir bhi chalta hai aur liye hue lock chhodta hai.

## Code likho

Ek `Librarian` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * s) hai aur extra space O(s) hai.

Aam galti: `finally` ke bina sirf job ke baad unlock karna, ya kuch lock pakde hue `tryWork` se `false` lautana.

**Sabke liye ek order, aur har lock ka aisa unlock jo chhoot na sake.**
