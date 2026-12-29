## Samasya

**Aisi ids do jo ek booth par kabhi dobara na aayein aur hamesha badhein, chahe uski ghadi ruki rahe ya peeche jaaye.**

```text
Input     Output
9         42
0 1 1 2   43
1 10      wait 1
1 10      wait 2
1 10      46
1 9       47
1 11      wait 3
1 9       32
1 8
0 8
```

Samay 10 me sirf do ids ki jagah hai. Uske baad koi jawab yaad ko nahi chhoota, jab tak ghadi 11 na dikhaye, jahan 46 banti hai.

## Samasya samjho

- Ghadiyan network se baar baar theek ki jaati hain, isliye thoda peeche jaana aam baat hai.
- Ek booth ki ids hamesha badhti hain, kyunki `last` aur sequence number ka joda sirf aage chalta hai.
- `-w` se rukna bulane wale ka kaam hai, isliye class ko apni ghadi nahi chahiye.

> **Note:** Id ke andar ka samay ghadi se thoda aage ka ho sakta hai. Wo pichhli id ke samay se pehle ka kabhi nahi hota.

## Hal tak pahuncho

### Example 1: thoda sa peeche jaana

`slip` 3 aur 2 sequence bits lo. 50 par ek id sequence 0 ke saath jaati hai. Ab ghadi 48 dikhati hai, aur agli id 50 aur sequence 1 ki hai. 46 par ghadi 4 peeche hai, isliye jawab -4 hai aur kuch store nahi hota. 50 par id ka sequence 2 hai.

**Kyun ye example?** Agar mana karte samay 46 store hota, to 47 ki call naya samay lagti, aur baad me 50 aur sequence 0 wali id phir se nikal jaati.

### Brute force

Saari ids ke samay rakho aur har call par sabse bada dhoondho. 2000 gaadiyon par ek id ke liye hazaaron kadam.

### Optimal

Pehle naya samay aur sequence number nikaalo: ghadi aage badhi to uska samay aur 0, warna `last` aur agla number. Har inkaar store karne wali line se pehle laut jaata hai. Isliye yaad ek hi jagah badalti hai, aur hamesha ek id ke saath.

## Code likho

Ek `TollIds` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) per call hai aur extra space O(1) hai.

Aam galti: Sequence bhar jaane par use phir 0 kar dena. Shaant test me kuch nahi hota. Shaam ki bheed me ek hi id do gaadiyon ko milti hai, aur ek gaadi dono ka paisa deti hai.

**Id unique isliye rehti hai ki banane wala kya yaad rakhta hai, isliye nahi ki uski ghadi kya kehti hai.**
