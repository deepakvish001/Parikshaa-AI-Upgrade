## Samasya

**Har field ke liye row par baithne wala pehla rule lo, aur default sirf tab lo jab us rule ke paas dene ko kuch na ho.**

```text
Input
3
{"mapping": [{"to": "rate", "choices": [{"when": [{"column": "Basis", "is": ["gm", "gram"]}], "take": "Rate"}, {"when": [{"column": "Rate/pc", "filled": true}], "take": "Rate/pc"}], "default": 450}, {"to": "stone", "choices": [{"take": "Stone"}]}], "row": {"Basis": "GM ", "Rate": "520", "Stone": "ruby"}}
{"mapping": [{"to": "rate", "choices": [{"when": [{"column": "Basis", "is": ["gm", "gram"]}], "take": "Rate"}, {"when": [{"column": "Rate/pc", "filled": true}], "take": "Rate/pc"}], "default": 450}, {"to": "stone", "choices": [{"take": "Stone"}]}], "row": {"Basis": "pc", "Rate/pc": " 1200"}}
{"mapping": [{"to": "rate", "choices": [{"when": [{"column": "Basis", "is": ["gm", "gram"]}], "take": "Rate"}, {"when": [{"column": "Rate/pc", "filled": true}], "take": "Rate/pc"}], "default": 450}, {"to": "stone", "choices": [{"take": "Stone"}]}], "row": {"Basis": "as told", "Stone": " "}}

Output
{"defaulted": [], "record": {"rate": "520", "stone": "ruby"}, "unfilled": []}
{"defaulted": [], "record": {"rate": "1200"}, "unfilled": ["stone"]}
{"defaulted": ["rate"], "record": {"rate": 450}, "unfilled": ["stone"]}
```

Ek hi mapping teen rows padhti hai: gram ka charge, piece ka charge, aur ek row jisme kuch nahi likha, jise tay kiya hua 450 milta hai. `stone` ka default nahi hai, isliye wo unfilled mein aata hai.

## Samasya samjho

- Choices ka kram matlab ka hissa hai: khaas pehle, aam baad mein.
- `defaulted` staff ko batata hai ki kaunsa number karkhane ne nahi likha tha.
- Jo field koi nahi bhar sakta wo chhod kar bataya jaata hai, andaaza kabhi nahi.

> **Note:** Cell khaali ho to agli choice par jaana madad jaisa lagta hai. Data ke kaam mein ye chup chaap do units mila deta hai.

## Hal tak pahuncho

### Example 1: nath ka karkhana jo jodi mein bechta hai

Field `unit` ki ek choice hai "`Sold by` `pair` ho aur `Metal` `gold` ho to `pair`", aur uske baad tay `piece`. Row mein `Pair` aur `silver` hai. Ek condition fail hai, isliye pehli choice sahi nahi aur `unit` `piece` hai.

**Kyun ye example?** Do mein se ek sahi condition par hi `any` aur `all` alag hote hain.

### Brute force

Pehle har field ki har choice jaancho, phir pehla haan dhoondho. Jawab wahi aata hai, par un rules par bhi mehnat hoti hai jinka ab koi matlab nahi.

### Optimal

Cells ek helper se padho jo na hone, `null` aur spaces ko khaali text bana de. Field ke liye pehli choice dhoondho jiski saari conditions sahi hon, aur wahin ruko. Wo kuch de to rakh lo. Na de to poocho ki field mein `default` key hai ya nahi.

## Code likho

Input padho, `map_row` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(fields · choices · conditions) per case hai aur extra space O(1) besides the answer hai.

Aam galti: `if field.get("default")` likhna. Tab 0 ka making charge unfilled ban jaata hai, aur koi karkhane ko us daam ke liye phone karta hai jo pehle se tay tha.

**Pehla sahi rule, uska apna source, phir uska default; aur zero bhi ek jawab hai.**
