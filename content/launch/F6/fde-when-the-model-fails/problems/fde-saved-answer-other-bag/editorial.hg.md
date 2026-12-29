## Samasya

**Jawab theek tab baanto jab model ko wahi cheez dikhti, aur purana jawab sirf tab do jab model fail ho.**

```text
Input
1
{"fresh": 300, "stale": 3600, "msgs": [{"id": 1, "at": 0, "passenger": "Asha", "question": "Where is my bag?", "facts": {"tag": "XK4471", "city": "Leh"}, "lang": "en", "prompt": "v7", "model": "large"}, {"id": 2, "at": 200, "passenger": "Asha", "question": "where is\nmy BAG? ", "facts": {"tag": "XK4471", "city": "Leh"}, "lang": "en", "prompt": "v7", "model": "large"}, {"id": 3, "at": 900, "passenger": "Asha", "question": "Where is my bag?", "facts": {"tag": "XK4471", "city": "Leh"}, "lang": "en", "prompt": "v7", "model": "large", "down": true}]}

Output
{"calls": 2, "replies": [{"from": "model", "text": "answer 1"}, {"from": "saved", "text": "answer 1"}, {"from": "old", "text": "answer 1"}]}
```

200 wala sawaal spaces aur capitals chhod kar wahi hai. 900 par jawab itna purana hai ki pehle nahi jaata, par model band ho to kaam ka hai.

## Samasya samjho

- `facts` ek passenger ka bag doosre passenger se door rakhta hai.
- Bag aage badhta hai to facts badalte hain, isliye purana jawab milta hi nahi. Kuch saaf karne ki zaroorat nahi.
- `fresh` paise bachata hai, `stale` shaam bachata hai. Ye do alag limits hain.

> **Note:** Jawab purana ho to passenger ko batao. Bina umar ka saved text ek chhota jhooth hai.

## Hal tak pahuncho

### Example 1: Tuesday ko naya prompt

Prompt ka version v8 dopahar 12 baje live hota hai. 11:59 ka sawaal v7 ke saath save hua tha. 12:01 par wahi shabd v8 ke saath aate hain: doosri key, nayi call. Agar 12:10 par v8 wapas le liya jaaye, to v7 wala jawab phir mil jaata hai aur 11 minute purana hai.

**Kyun ye example?** Ye dikhata hai ki key mein version hone se release bhi saaf hota hai aur wapas jaana bhi.

### Brute force

Saare likhe jawabon ki list rakho aur paanchon hisse har ek se milao. Sahi hai, par har message par poori list dekhni padti hai.

### Optimal

Question saaf karo, paanchon hisse ek list mein rakho aur use sorted keys ke saath JSON mein likho. Wahi text key hai. Text ko `at` ke saath save karo. Ek baar padho: fresh ho to turant wapas, warna model se poochho, aur wo fail ho tabhi usi saved row ko lambi limit se dobara dekho.

## Code likho

Input padho, `answer` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m) per case hai aur extra space O(m) hai.

Aam galti: "Safe rahne ke liye" passenger ko jodna. Isse gayab facts chhup jaate hain, aur har aam sawaal ke paise baar baar lagte hain.

**Key ek vaada hai: wahi key, wahi prompt.**
