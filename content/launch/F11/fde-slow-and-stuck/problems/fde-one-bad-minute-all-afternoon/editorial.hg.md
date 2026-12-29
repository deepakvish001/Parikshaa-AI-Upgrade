## Samasya

**Har second tay karo ki kaunse cards jaayein, taaki dobara calls server ko kabhi daba na sakein.**

```text
Input
1
{"price": 2, "full": 4, "tries": 5, "room": 5, "new": [2, 1, 0], "down": [[0, 0]]}

Output
{"answered": 3, "calls": [2, 3, 0], "given_up": []}
```

Second 0 mein do calls fail hoti hain. 4 sikkon ka bhara batua dono dobara calls ka paisa 2 ke hisaab se deta hai, aur naye card ke saath 3 calls banti hain, sabka jawab aata hai.

## Samasya samjho

- Pehli calls muft hain: naye customers ka kaam hamesha hota hai.
- Dobara calls ko sikke chahiye, aur sikke jawab se aate hain. Server down ho to batua khaali ho jaata hai aur dobara calls apne aap ruk jaati hain.
- Top `full` lambe achhe samay ke baad ek saath jaane wali calls ko hadd mein rakhta hai.

> **Note:** Akela har counter kuch galat nahi kar raha tha. Sab milkar roz se das guna load bhej rahe the, aur ab galti wo load tha, atakna nahi.

## Hal tak pahuncho

### Example 1: 4 ki jagah wala server, har second do naye cards, price 2, batua 2

Wo second 5 aur 6 mein down hai. 5 mein do calls fail. 6 mein do naye cards aur ek dobara fail, aur batua khaali. 7 mein sirf do naye jaate hain; dono ka jawab aata hai aur 2 sikke laata hai. 8 mein do naye ke saath ek dobara jaata hai. Yahan se line chhoti hoti jaati hai.

**Kyun ye example?** Isme batua khaali hota aur phir bharta dikhta hai.

### Brute force

Har second phir call karo. Ek minute ke atakne ke baad saare ruke cards ek saath aate hain, server jitna kar sakta hai usse zyada, isliye sab fail aur sab phir aate hain. Ye apne aap kabhi khatam nahi hota.

### Optimal

Object sikke, ruki line, har card ki calls aur chhode hue cards yaad rakhta hai. Har turn paanch kadam kram se karta hai, aur har card zyada se zyada kuch hi baar hilta hai.

## Code likho

Ek `ProofDesk` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(calls) per case hai aur extra space O(waiting cards) hai.

Aam galti: Muft call bhool jaana. Shaam ko naye cards nahi aate, koi jawab sikke nahi laata, aur aakhri customers proof ka hamesha intezaar karte hain.

**Dobara calls ka paisa kaamyaab calls se lo, to beemar server ko uska aaram mil jaata hai.**
