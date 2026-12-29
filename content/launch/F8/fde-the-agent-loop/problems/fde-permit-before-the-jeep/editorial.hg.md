## Samasya

**Trip ka har part tabhi chalao jab jo use chahiye wo ho, aur baaki ke baare mein batao ki wo kyun nahi chala.**

```text
Input
1
{"parts": [{"name": "camp", "needs": ["jeep"], "after": []}, {"name": "jeep", "needs": ["permit"], "after": []}, {"name": "permit", "needs": [], "after": []}, {"name": "bus", "needs": [], "after": []}], "hands": 2, "fails": ["permit"]}

Output
{"parts": {"bus": {"is": "done"}, "camp": {"because": ["permit"], "is": "blocked"}, "jeep": {"because": ["permit"], "is": "blocked"}, "permit": {"is": "failed"}}, "rounds": [["permit", "bus"]]}
```

Round 1 mein `permit` aur `bus` jaate hain. Permit fail hota hai, isliye `jeep` blocked hai, aur uske peeche `camp` bhi. Bus ka isse koi lena dena nahi, wo done hai.

## Samasya samjho

- `needs` ko success chahiye, `after` ko sirf ant.
- Blocking plan mein kisi tay kram se nahi chalti: camp jeep ke upar likha ho sakta hai.
- `stuck` plan ki galti hai, `blocked` kuch aisa hai jo hua.

> **Note:** Plan model likhta hai, isliye ek doosre ka ya helicopter ka wait karte parts sach mein aate hain. Unse run saaf jawab ke saath khatam hona chahiye, atakna nahi chahiye.

## Hal tak pahuncho

### Example 1: ek haath wali raft trip

`guide` round 1 mein fail hota hai, isliye `raft` blocked hai. `bus` round 2 mein chalti hai. Price sheet `raft` aur `bus` ke baad hai, isliye round 3 price sheet hai.

**Kyun ye example?** Blocked part kabhi chala nahi, phir bhi wo price sheet ko aage jaane deta hai.

### Brute force

Pehle har part ke liye wo sab nikaalo jo use paas ya door se chahiye. Phir part tab blocked hai jab inme se koi fail hua. Ye chhota hai, par ye sets plan ke square ke hisaab se badhte hain.

### Optimal

Har part ki ek state rakho. Round se pehle blocking ko tab tak failao jab tak kuch badalna band na ho. Phir wo parts lo jinki needs done hain aur jinke `after` parts ki koi bhi state hai, `hands` tak kaato aur chalao. Jab koi ready na ho, bina state wale parts stuck hain. Wajah ke liye dekhe hue naamon ke set ke saath `needs` par peeche chalo.

## Code likho

Input padho, `run_plan` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(rounds · (n + links)) per case, a little more where blocking spreads backwards hai aur extra space O(n + links) hai.

Aam galti: Blocked parts ke liye plan par sirf ek baar chalna. Camp agar jeep ke upar likha hai, to wo bahut jaldi dekha jaata hai aur stuck reh jaata hai.

**Customer ko wo part batao jo fail hua, wo nahi jo uska wait kar raha tha.**
