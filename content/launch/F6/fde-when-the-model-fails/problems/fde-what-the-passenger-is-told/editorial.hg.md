## Samasya

**Events ki list se aisi lines banao jo events se zyada kuch dava na karein.**

```text
Input
2
{"now": 500, "events": [{"kind": "answer", "from": "saved", "saved_at": 475}, {"kind": "action", "name": "open a claim", "result": "ok", "ref": "H-204"}, {"kind": "action", "name": "send the bag to your hotel", "result": "no_reply"}]}
{"now": 90, "events": [{"kind": "action", "name": "call you at 9:00", "result": "failed"}]}

Output
["This answer was saved 25 minutes ago. It may have changed.", "Done: open a claim. Reference H-204.", "Not sure: send the bag to your hotel. A person will check."]
["I could not answer your question.", "Not done: call you at 9:00. Please call the bag desk."]
```

Case 1 mein ek action saabit hai aur ek ka kisi ko pata nahi. Case 2 mein jawab nahi hai, aur ye sabse pehle kaha jaata hai.

## Samasya samjho

- `no_reply` failure nahi hai. Kaam ho gaya ho sakta hai, sirf reply kho gayi.
- Ek `ok` saboot hai, uske baad kuch bhi aaya ho.
- Purane jawab par chup rehna bhi jhooth hai, isliye uski umar batayi jaati hai.

> **Note:** Banane se pehle ye shabd customer ki desk ko dikhao. Line saaf na ho to phone unhi ke paas aata hai.

## Hal tak pahuncho

### Example 1: Jorhat jaata hua ek sitar ka case

Action "open a claim" ke results hain failed, no_reply, failed. Koi `ok` nahi. Ek `no_reply` hai, isliye line "Not sure" hai. Agar ek aur try `ok` hoti, reference H-9 ke saath, to line "Done" hoti, H-9 ke saath.

**Kyun ye example?** Ye dikhata hai ki results mein taakat ka kram hai: ok, phir no_reply, phir failed. Time ka isme koi kaam nahi.

### Brute force

Har action ke liye saare events phir se padho. Ye bhi sahi hai, par taakat wala rule loop mein chhup jaata hai.

### Optimal

Events ek baar dekho. Aakhri answer event yaad rakho, aur har action ki tries uske naam ke neeche list mein rakho; dict yaad rakhti hai ki kaunsa naam pehle aaya. Phir jawab wali line likho, aur har action ke liye pehle `ok` poochho, phir `no_reply`, aur tab hi "Not done" kaho.

## Code likho

Input padho, `honest_note` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) per case hai aur extra space O(n) hai.

Aam galti: Sirf aakhri try dekhna. Time out ke baad doosri try aksar isi liye fail hoti hai ki pehli chal gayi thi.

**Jo pata hai wo kaho, jo nahi pata wo bhi kaho, aur dono ko kabhi mat milao.**
