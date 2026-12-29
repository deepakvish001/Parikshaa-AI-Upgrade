## Samasya

**Sawaal mein naam, village aur lambe numbers badlo aur baaki har letter ko waisa hi chhodo.**

```text
Input
1
{"name": "Mina Devi", "village": "Pipli", "text": "I am Mina Devi from Pipli, call me on 5550120034. Why do cotton leaves curl?"}

Output
"I am [name] [name] from [village], call me on [number]. Why do cotton leaves curl?"
```

Mina aur Devi naam ke do words hain, isliye do `[name]` hain. Pipli ke sirf letters jaate hain, comma nahi, aur das digits `[number]` ban jaate hain.

## Samasya samjho

- `name` mein kai words ho sakte hain, aur unmein se ek akela bhi kisaan tak pahuncha sakta hai.
- `null` ka matlab hai ki milane ke liye kuch hai hi nahi.
- Dose aur daam jaise chhote numbers sawaal ka hissa hain aur rehte hain.

> **Note:** Isse wahi nikalta hai jo call record ko pata hai. Text mein padosi ka naam ho to reh jaayega, isliye bhejne se pehle ek insaan file padhta hai.

## Hal tak pahuncho

### Example 1: Kheda ka kisaan Hari

"Hari, 9 acre at kheda." mein pehla beech ka hissa Hari hai aur "[name]," deta hai. 9, acre aur at rehte hain. Aakhri hissa kheda hai, jo small letters mein village ke barabar hai, aur "[village]." deta hai.

**Kyun ye example?** Ismein ek mark bachta hai, ek chhota number bachta hai aur capitals ka fark bhi dikhta hai.

### Brute force

Dono siron se andar chalte hue har word ka beech nikalo, phir use list ki har cheez se jaancho. Kharcha utna hi hai, bas lines zyada hain.

### Optimal

Naam ke words ko small letters mein ek set mein rakho. Text ko spaces par split karo. Har word se marks hatao, beech ke hisse ko rules ke kram mein jaancho, aur naya word unhi marks ke beech rakho. Phir sab ko spaces se jod do.

## Code likho

Input padho, `take_out` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(length) per case hai aur extra space O(length) hai.

Aam galti: Poore text par search and replace chalana. Tab kisaan Ram ki wajah se gram ban jaata hai g[name], aur fasal wala sawaal bigad jaata hai.

**Niji data word by word nikalta hai, letter by letter nahi.**
