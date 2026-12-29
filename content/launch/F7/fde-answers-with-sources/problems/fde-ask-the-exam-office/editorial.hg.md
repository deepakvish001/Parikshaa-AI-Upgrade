## Samasya

**Jawab sirf saboot ke saath dikhao, aur haar jaldi aur imaandari se maano.**

```text
Input
1
{"question": "When is the practical exam?", "floor": 50, "need": 1, "tries": 3, "passages": [{"id": "E-4", "score": 81, "text": "The practical exam is on 12 May, the viva on 14 May."}], "model": [{"answer": "It is on 13 May.", "source": "E-4", "quote": "practical exam is on 12 May"}, {"answer": "It is on 12 May.", "source": "E-4", "quote": "practical exam is on 12 May"}]}

Output
{"asked": [["", ["E-4"]], ["number", ["E-4"]]], "result": {"answer": "It is on 12 May.", "source": "E-4"}}
```

Quote 12 kehta hai, jawab 13, isliye pehli koshish fail hai. Note kaam aata hai, aur doosra jawab saabit hai.

## Samasya samjho

- `office` mein kaaran hota hai. "nothing found" matlab document nahi hai, "not proved" matlab prompt kamzor hai: do alag ilaaj.
- Note model ko batata hai ki kya galat tha, isliye agli koshish andhi koshish se behtar hoti hai.
- Wahi numbers, wahi shabd nahi: model sach baat kai tarah se kehta hai.

> **Note:** Floor pasand ki baat nahi hai. Pachaas purane questions lo aur dekho ki kis score par galat passages shuru hote hain.

## Hal tak pahuncho

### Example 1: fee jise do vote chahiye

Need 2, tries 3. Try 1 ka quote fail: 2 jawab chahiye, 2 calls bachi, aage badho. Try 2 saabit. Try 3 fail: 1 chahiye, 0 calls bachi. Question office ko jaata hai.

**Kyun ye example?** Try 2 par bhi fail hota to kaam wahin khatam hota, aur teesri call bach jaati.

### Brute force

Saare jawab pehle se pata hote to poori kataar jaanch kar sabse pehla ant dhoondh lete: None, alag number, kaafi saboot, ya ek fail zyada. Loop ko jaanchne ke liye achha hai, par live nahi chal sakta.

### Optimal

Note, pehla saabit jawab aur ek ginti rakho. Jab tak baaki saboot bachi hui calls mein aa sakte hain, poochho aur jaancho. None par, alag numbers par, ya ginti poori hote hi nikal jao.

## Code likho

Input padho, `reply` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(k · c) per case, k the calls and c the size of the texts hai aur extra space O(c) hai.

Aam galti: Source ko search ke saare passages mein dhoondhna. Tab model us passage se rule "saabit" karta hai jo use dikhane laayak bhi nahi tha.

**Saboot nahi to jawab nahi, aur bina ummeed ke koi paise wali call nahi.**
