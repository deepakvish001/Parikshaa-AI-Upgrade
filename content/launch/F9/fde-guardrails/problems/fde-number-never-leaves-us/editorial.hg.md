## Samasya

**Poori chat mein model tags ke saath kaam kare aur member ko asli values dikhein.**

```text
Input
1
{"messages": ["Call 98765 43210 about my claim", "Yes, 98765 43210. Or mail meera@post.in"], "replies": ["We will call [PHONE_1].", "Noted: [PHONE_1] and [EMAIL_1]."]}

Output
{"seen": ["We will call 98765 43210.", "Noted: 98765 43210 and meera@post.in."], "sent": ["Call [PHONE_1] about my claim", "Yes, [PHONE_1]. Or mail [EMAIL_1]"]}
```

Wahi number dono messages mein hai aur use ek hi tag milta hai. Replies mein tags ki jagah values wapas aa jaati hain.

## Samasya samjho

- Tag model ko batata hai ki cheez kis kind ki hai, aur pehle wali hi hai ya nahi.
- Tags ki table chat ki hai aur hamare paas rehti hai.
- Reply mein banaya hua number khatarnak hai: member us par call kar sakta hai.

> **Note:** Apne logs bhi dekho. Chhupane se **pehle** ka text wahan nahi likha jaana chahiye, warna number doosre darwaze se ghar ke bahar chala gaya.

## Hal tak pahuncho

### Example 1: ek beti jo apne pita ke liye likhti hai

Wo likhti hai "Papa 60000 44444, me 60000 55555". Model tags 1 aur 2 padhta hai aur jawab deta hai "Call [PHONE_2] first, [EMAIL_1] later". Tag 2 60000 55555 ban jaata hai. Email kabhi di hi nahi gayi, isliye aakhri tag `[hidden]` dikhta hai.

**Kyun ye example?** Isme ek value hai jo lautni chahiye aur ek tag jiska koi matlab nahi.

### Brute force

Saare messages rakho aur har reply ke liye table pehle message se dobara banao. Nateeja wahi hai, par lambi chat baar baar padhi jaati hai.

### Optimal

Do dicts rakho: detail ke saade roop se tag, aur tag se pehli likhawat. Jaate waqt har mili detail badlo aur nayi ko khaali number do. Wapas aate waqt pehle model ki banayi cheezein chhupao, phir ek hi pass mein tags bharo, taaki abhi rakhi hui value ko phir kabhi na chhua jaaye.

## Code likho

Ek `Desk` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) for each message of n letters, beside the search for a free number hai aur extra space O(d) for d details hai.

Aam galti: Pehle values bharna aur baad mein chhupana. Tab search ko member ka apna phone milta hai aur wo use chhupa deta hai.

**Model ke apne text par chhupao, values sabse aakhir mein bharo, aur table chat jitni der rakho.**
