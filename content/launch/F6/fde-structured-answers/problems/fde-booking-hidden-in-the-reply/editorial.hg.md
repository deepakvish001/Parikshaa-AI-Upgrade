## Samasya

**Aise text mein `kind` key wala aakhri poora JSON object dhoondho, jisme aur cheezein bhi hain.**

```text
Input
2
{"reply": "Sure! Here is the request:\n```json\n{\"kind\": \"hotel\", \"to\": \"Goa\", \"stay\": {\"nights\": 3}}\n```"}
{"reply": "I am sorry, I could not find a trip in this message."}

Output
{"kind": "hotel", "stay": {"nights": 3}, "to": "Goa"}
null
```

Fence aur namaste sirf text hain. Unke beech ka object poora hai aur usme `kind` hai. Doosri reply mein koi bracket nahi, isliye kuch nahi milta.

## Samasya samjho

- Reply text hai, JSON nahi. Uska sirf ek hissa JSON ho sakta hai.
- `kind` saabit karta hai ki object booking request hai.
- Sudhaar draft ke baad aata hai, isliye aakhri wala maana jaata hai.

> **Note:** Kai model APIs ko sirf JSON dene ko kaha ja sakta hai. Wo bhi karo, par ye reader rakho: purane prompts, doosre models aur kati hui replies phir bhi aati hain.

## Hal tak pahuncho

### Example 1: ek placeholder aur ek log line wali reply

`Hi {name}: {"kind": "bus"} {"tokens": 9}` mein pehle bracket par JSON nahi milta, isliye ek character aage. Doosre par bus ki request milti hai: yaad rakho aur uske peeche kood jao. Teesra object bina `kind` ka hai: uske bhi peeche kood jao. Jawab bus hai.

**Kyun ye example?** Isme bracket ke teeno matlab hain: sirf text, asli request, aur koi doosra object.

### Brute force

Har opening bracket ke liye uske baad ka har closing bracket try karo. Jawab sahi hai, par 4000 characters ki reply mein kai brackets hon to text baar baar padha jaata hai.

### Optimal

Decoder ko pehle se pata hai ki value kahan khatam hoti hai, kyunki wo strings aur andar ke objects theek se padhta hai. Use position do. Mil jaaye to object aur uska ant milta hai, aur wahin se aage badho. Na mile to sirf wahi ek bracket text hai.

## Code likho

Input padho, `find_request` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) for a usual reply hai aur extra space O(n) hai.

Aam galti: Brackets khud ginna. Note `gate }` tumhari ginti jaldi band kar deta hai, kyunki wo bracket string ke andar hai.

**JSON kahan shuru aur kahan khatam hai, ye JSON reader ko tay karne do, brackets ke pattern ko kabhi nahi.**
