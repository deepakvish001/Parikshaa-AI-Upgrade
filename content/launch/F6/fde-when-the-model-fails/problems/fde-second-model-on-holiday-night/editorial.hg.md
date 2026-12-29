## Samasya

**Doosra provider sirf tab lo jab wo madad kar sake, aur usse uski bhasha mein baat karo.**

```text
Input
2
{"system": "Be kind.", "room": 40, "turns": [{"who": "passenger", "text": "My bag XK4471 is lost."}, {"who": "helper", "text": "It is in Goa."}, {"who": "passenger", "text": "Please hurry."}, {"who": "passenger", "text": "My sitar is in it."}], "main": {"error": "timeout"}, "second": {"text": "It flies tonight."}}
{"system": "Be kind.", "room": 40, "turns": [{"who": "passenger", "text": "Where is my bag?"}], "main": {"text": "In Leh."}, "second": {"error": "down"}}

Output
{"alert": false, "by": "second", "sent": [{"content": "Be kind.\n\nMy bag XK4471 is lost.", "role": "user"}, {"content": "It is in Goa.", "role": "model"}, {"content": "Please hurry.\nMy sitar is in it.", "role": "user"}], "text": "It flies tonight.", "why": null}
{"alert": false, "by": "main", "sent": null, "text": "In Leh.", "why": null}
```

Timeout par chat doosre provider ke paas jaati hai, passenger ke do texts jude hue. Main se text mil jaaye to kaam wahin khatam.

## Samasya samjho

- Error ki kism faisla karti hai, sirf ye nahi ki error aaya.
- Instruction pahunchni chahiye, warna doosra model aise vaade karega jo airline ne kabhi nahi kiye.
- `alert` hamare liye khabar hai, `why` app ke liye.

> **Note:** Zaroorat padne se pehle apna test set doosre provider par chalao. Jis model ne tumhara prompt kabhi nahi dekha, wo waisa hi bartaav nahi karega.

## Hal tak pahuncho

### Example 1: teen messages ki chat aur kam jagah

System 5 words, messages user 6, model 4, user 3. Room 12 hai aur words 18 hain. Pehla hatao to 12 bachte hain, jo aa jaate hain, par list `model` se shuru hoti hai. Use bhi hatao to 8 words bachte hain: system aur aakhri sawaal.

**Kyun ye example?** Ye dikhata hai ki dono sharten ek hi loop mein honi chahiye. Ek ko theek karne se doosri toot sakti hai.

### Brute force

Sabse purane se har mumkin shuruaat try karo, aur pehli list lo jisme aage sahi role ho aur jo aa jaaye.

### Optimal

Pehle errors ki teen dheriyan. Phir turns jodo, system text aur saare messages ke words gino, aur jab tak ginti zyada hai ya aage `model` message hai, aage se hatao. Jo bacha use system text milta hai, aur ek call hoti hai. Alert har raaste ke saath chalta hai.

## Code likho

Input padho, `ask_with_backup` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) per case hai aur extra space O(n) hai.

Aam galti: Sab kuch aage bhej dena. `refused` ke baad doosra provider wahi likh sakta hai jo pehle ne sahi wajah se nahi likha.

**Doosra provider doosra contract hai: alag form, alag limit, wahi niyam.**
