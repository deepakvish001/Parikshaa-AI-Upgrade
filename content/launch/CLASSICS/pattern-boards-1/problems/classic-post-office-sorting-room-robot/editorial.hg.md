## Samasya

**Har pahunchne layak cell saaf karo aur robot ko wahin, usi direction me wapas laao.**

```text
Input       Output
2 3 2 1 0   5 YES
.#.
...
```

Khaali cells neeche ki row aur columns 1 aur 3 ke upar wale cell hain, kul paanch, sab aapas me jude. Robot wahin khatam karta hai jahan se chala tha.

## Samasya samjho

- Robot apni position nahi batata, to kadam khud ginne padte hain.
- Ruka hua move batata hai ki aage rack ya deewar hai.
- Jawab me sirf cells nahi, position aur direction bhi chahiye.

> **Note:** Har call gini jaati hai, to bina wajah kisi cell par dobara mat jao.

## Hal tak pahuncho

### Example 1: room ka ek chhota kona

L shape ke khaali cells lo: ek column me do aur neeche wale ke right me ek. Neeche se upar dekhte hue shuru karo. Upar jao aur saaf karo. Wahan har direction band ya visited hai, to ghoom jao, ek kadam peeche aao aur phir ghoom jao. Phir right mudo, teesre cell me jao, saaf karo aur usi tarah lauto.

**Kyun ye example?** Isse dikhta hai ki wapsi me direction bhi wapas honi chahiye, warna agla turn galat taraf hota hai.

### Brute force

Map ho to search se cells gin sakte ho, par robot kuch nahi dikhata. Cells yaad rakhe bina har raasta dobara chalna allowed calls se bahut zyada calls leta hai.

### Optimal

Start ko (0, 0) aur direction ko upar maano. Cell saaf karo aur mark karo. Chaaron directions turn ke order me try karo. Agar agla cell naya hai aur move chal gaya to use explore karo, phir do baar mudo, move karo aur do baar mudo. Robot ab bilkul pehle jaisa hai, to agli direction ke liye right mudo.

## Code likho

Input padho, `cleanRoom` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-post-office-sorting-ro-run]]

Time complexity O(k), k is the number of reachable cells hai aur extra space O(k) hai.

Aam galti: wapas aana par dobara ghoomna bhool jaana. Tab tumhare coordinates robot se mel nahi khaate.

**Agla move try karne se pehle har move ko poora undo karo.**
