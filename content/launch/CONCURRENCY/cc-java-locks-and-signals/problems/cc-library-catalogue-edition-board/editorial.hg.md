## Samasya

**Board naya catalogue edition kaise lagaye ki readers kabhi na ruken aur adhoora edition kabhi na dekhen?**

```text
Input           Output
2               true 2 2 6 6
2 2 5 1 0 0     false 2 2 6 6
1 3 4 4 4 0 0   kept
                2 2 6 6
                2 2 6 6
```

Edition 2 khaali board par store hota hai. Edition 1 ka number chhota hai, isliye `publish` `false` deta hai aur board par edition 2 hi rehta hai.

## Samasya samjho

- Reader `copiesOf` ki kisi bhi do calls ke beech aa sakta hai.
- Jo edition de diya gaya wo ek vaada hai: uske numbers wahi rahenge.
- Rival pehle khatam ho sakta hai, isliye "main naya hoon?" ant mein poochha jaata hai.

> **Note:** `volatile` naya reference sabko dikhata hai; wo "compare karo, phir store karo" ko ek step nahi banata.

## Hal tak pahuncho

### Example 1: beech mein rival

Board par edition 3 hai. Thread A do shelves wala edition 4 shuru karke pehli ginti padhta hai. Thread B edition 6 bana kar store kar deta hai. A doosri ginti padhta hai, dono ko object mein lapetta hai aur lock leta hai. 4, 6 se bada nahi, to A `false` deta hai. Har reader ne 3 ya 6 dekha, 4 ka tukda kabhi nahi.

**Kyun ye example?** build se pehle kiya check haan bolta aur edition 6 ko phenk deta.

### Brute force

`publish` aur `current` dono synchronized kar do. Adhoora kuch nahi dikhega, par har reader sabse dheeme build jitna rukega, jo task mein mana hai.

### Optimal

Saari ginti local array mein padho. Ek object banao jiske saare fields `final` hon, array ki apni copy ho aur total constructor mein nikle. Phir chhote `synchronized` block ke andar board wale number se compare karke reference `volatile` field mein store karo. `current()` bas wahi field lautata hai.

## Code likho

Ek `Board` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total shelves) hai aur extra space O(total shelves) hai.

Aam galti: object ko board par rakh kar baad mein bharna, ya memory bachane ke liye purana array dobara use karna.

**Pehle object poora karo, phir dikhao, aur dobara mat chhuo.**
