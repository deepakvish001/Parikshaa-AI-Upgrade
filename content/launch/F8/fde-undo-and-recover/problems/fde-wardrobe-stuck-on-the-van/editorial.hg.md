## Samasya

**Jo wapas ho sakta hai use wapas lo, par jo nahi ho sakta uske neeche ki zameen mat kheencho.**

```text
Input
1
[{"name": "van", "undo": "cancel_van", "ref": "K-1", "on": [], "says": ["ok"]}, {"name": "lift", "undo": "cancel_lift", "ref": "K-2", "on": [], "says": ["ok"]}, {"name": "load", "undo": "unload", "ref": "K-3", "on": ["van"], "says": ["ok"]}]

Output
{"calls": ["K-3", "K-2", "K-1"], "result": {"kept": [], "stuck": [], "undone": ["load", "lift", "van"]}}
```

Sample 1 mein har undo chal jaata hai, isliye steps bas ulte kram mein jaate hain. Sample 2 mein utaarna mana ho jaata hai. Van aur uska helper rehte hain, jabki lift aur bill ka usse koi lena dena nahi, isliye wo chale jaate hain.

## Samasya samjho

- `gone` success hai: maksad ye hai ki cheez ab khadi na ho.
- `kept` program ka failure nahi hai. Ye ek faisla hai jo insaan par chhoda gaya.
- Kept steps doosron ko waise hi rokte hain jaise stuck wale.

> **Note:** `stuck` aur `kept` wali do lists Meena ko milti hain. Pehli batati hai kise phone karna hai, doosri ki tab tak kya ruka rahega.

## Hal tak pahuncho

### Example 1: van par ek desk, aur customer ko ek text

Round 1: text ka undo `ok`, utaarna `busy`, van ruki hui. Wait. Round 2: utaarna `gone`, kyunki driver kar chuka hai. Ab van par kuch nahi tika, aur wo usi round mein cancel hoti hai.

**Kyun ye example?** Ye dikhata hai ki round aakhri se pehle tak kyun chalta hai: jo khulta hai wo abhi aage hi hota hai.

### Brute force

Kaagaz par nikalo ki har step kis round mein khulega, aur calls sort karo. Iske liye saare jawab pehle se chahiye.

### Optimal

Khade steps aur chhode gaye steps rakho. Har round mein peeche se chalo, jis par koi khada step tika ho use chhodo, aur undo ek baar call karo. Jo `busy` teesra nahi hai wo ek aur round maangta hai.

## Code likho

Input padho, `take_back` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(s²) per round hai aur extra space O(s) hai.

Aam galti: Undo ka error pakadna, log mein likhna aur agle par badh jaana. Ye savdhaan lagta hai, aur van isi tarah cancel hui thi.

**Fail hua undo un sab ko bachata hai jin par wo khada hai.**
