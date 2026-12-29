## Samasya

**Arguments mein jo bhi galat hai sab batao, har field ki zyada se zyada ek problem.**

```text
Input
1
{"schema": {"room_type": {"type": "string", "required": true, "allowed": ["single", "twin", "deluxe"]}, "nights": {"type": "integer", "required": true, "min": 1, "max": 30}, "breakfast": {"type": "boolean"}}, "args": {"room_type": "twin", "nights": 45}}

Output
[["nights", "too_big"]]
```

Sirf `nights` rule todta hai: 45, 30 se zyada hai. Breakfast wali field gayab reh sakti hai.

## Samasya samjho

- `unknown` aayi hui cheezon ko dekhkar milta hai; `missing` schema ko dekhkar. Ek walk dono nahi dekh sakti.
- 0, `False` aur khaali text sach mein bheje gaye the. Sirf `None` aur gayab field missing hain.
- List ka kram zaroori hai: galat type ki value ko minimum se compare nahi kar sakte.

> **Note:** Poori schema language ke liye ready libraries ye kaam karti hain. Ye paanch sawaal pata hon to aisi library ki report padhna aasan ho jaata hai.

## Hal tak pahuncho

### Example 1: thode aaram ke liye din ka room

Schema ko `hours` chahiye, 1 se 6 tak ka integer, required. Model `hours` 0 aur `pool` true bhejta hai. Pehli walk ko `pool` milta hai, jo unknown hai. Doosri ko 0 milta hai: wo maujood hai, integer hai, aur 1 se kam hai. Dono problems saath return hoti hain.

**Kyun ye example?** Isme dono walks se ek ek problem hai, aur ek 0 jo missing nahi hai.

### Brute force

Dono dicts ke naam jodo, sort karo, aur har naam ke liye sawaal poocho. List wahi aati hai, bas ek sort zyada hai jiski zaroorat nahi.

### Optimal

Pehle wo fields jodo jo schema mein nahi hain. Phir schema par chalo: missing, type, allowed, sabse chhota, sabse bada, aur jo pehla lagu ho wahin ruko. Integer se pehle boolean dekho, kyunki Python mein `True` bhi integer hai.

## Code likho

Input padho, `check_arguments` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(f) per case hai aur extra space O(f) hai.

Aam galti: Missing field ke liye `if not value` likhna. Tab zero guests "kuch bheja hi nahi" lagta hai, aur field required na ho to 0 guests ki booking phir se nikal jaati hai.

**Jo aaya use schema se milao, aur schema ko jo aaya usse milao.**
