## Samasya

**Test set ke do versions phir se banao aur do runs ko us hisse par milao jo beech mein nahi badla.**

```text
Input
1
{"log": [{"v": 1, "op": "add", "id": "G1", "text": "white fly on cotton", "answer": "yellow traps"}, {"v": 1, "op": "add", "id": "G2", "text": "when to sow gram", "answer": "in October"}, {"v": 2, "op": "add", "id": "G3", "text": "seed rate for onion", "answer": "8 kg an acre"}, {"v": 2, "op": "add", "id": "G4", "text": "salt in the soil", "answer": "send a soil sample"}], "old": {"v": 1, "passed": ["G1", "G2"]}, "new": {"v": 2, "passed": ["G1", "G2"]}}

Output
{"fair_new": [2, 2], "fair_old": [2, 2], "new": [2, 4], "old": [2, 2]}
```

Poore scores 2 mein se 2 aur 4 mein se 2 hain, jo bura dikhta hai. Sirf G1 aur G2 dono versions mein hain, aur un par kuch kharaab nahi hua. Do naye sawaal ek purani kamzori dikhate hain.

## Samasya samjho

- `fix` sirf naya hissa batata hai; doosra hissa pehle se aata hai.
- Jin entries ka `v` run ke version se bada hai, wo us run ke liye thi hi nahi.
- Fair dono versions ke aakhri haal se tay hota hai, isse nahi ki sawaal ko kitni baar chhua gaya.

> **Note:** Line jo bhi score bataye uske saath set ka version ho: "version 3 par 50 mein se 41". Iske bina baad mein koi use mila nahi sakta.

## Hal tak pahuncho

### Example 1: ek sawaal jo do baar sudhara gaya

G1 ka jawab version 1 mein "cut early" hai, version 2 mein "wait", aur version 3 mein "cut early". Version 1 aur 3 ke beech wo fair hai, 1 aur 2 ke beech nahi. Version 2 wala run yahan kisi se nahi milaya jaata.

**Kyun ye example?** Ye dikhata hai ki faisla dono aakhri haal karte hain.

### Brute force

Har id ke liye har version ke hisaab se log shuru se padho. 3000 entries aur 1500 ids par ye funder ke ek sawaal ke liye lagbhag nabbe laakh steps hain.

### Optimal

Log ko ek baar purane version tak aur ek baar naye version tak chalao, har baar text aur answer ke apne dict mein. Fix naya record banata hai, isliye versions kuch nahi baantte. Fair ids dono dicts mein barabar record ke saath hain, aur scores unhi par gine jaate hain.

## Code likho

Input padho, `compare` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) per case hai aur extra space O(n) hai.

Aam galti: Id par bharosa karna. Wo kehti hai ki row wahi hai, ye nahi ki row ab bhi wahi baat poochhti hai.

**Do scores sirf un sawaalon par milaaye ja sakte hain jo dono sets mein barabar hain.**
