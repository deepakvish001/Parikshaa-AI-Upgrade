## Samasya

**Shard ka kind chuno, badi firm ko kaato, aur baaki sabko aise rakho ki raat, badi firm, growth aur bill sab theek rahein.**

```text
Input
2
{"firms": [39, 8, 4, 4, 2, 1], "kinds": [[36, 5, 60], [80, 4, 200]], "grow_giant": 120, "grow_small": 150, "window_min": 160, "merge_min": 10, "giant_by": 130, "budget": 180}
{"firms": [39, 8, 4, 4, 2, 1], "kinds": [[36, 5, 60], [80, 4, 200]], "grow_giant": 120, "grow_small": 150, "window_min": 160, "merge_min": 40, "giant_by": 130, "budget": 1000}

Output
{"kind": 0, "shards": [[0, 1], [0, 2, 3], [4, 5]]}
night:ok giant:ok room:ok cost:ok
null
no design
```

Teesra shard sirf 3 blocks ke liye hai. Badi firm ko kisi aur tarah kaatne se wo nahi bachta.

## Samasya samjho

- Zyada pieces badi firm ka kaam chhota karte hain aur uska merge lamba. Isliye na 1 hamesha sahi hai, na sabse zyada.
- Piece ke paas ki jagah paise ki hai: wahan rakhi chhoti firms ko apna shard nahi chahiye.
- `night` aaj ke blocks ginta hai, `room` agle saal ke.

> **Note:** Kisi bhi size ki cheezein pack karna mushkil search hai. Yahan har chhota size agle ko poora bhaag deta hai, aur isi se kaam aasaan hota hai.

## Hal tak pahuncho

### Example 1: 4 ke slots

Do shards me 10 aur 7 blocks khaali hain. 4 ke slots me ye 2 + 1 = 3 hain. 8 ki firm pehle par rakho: 2 aur 7 bache, yaani 0 + 1 = 1 slot. 8 ki firm hamesha 4 ke theek 2 slots leti hai, chahe kahin bhi jaaye.

**Kyun ye example?** Isliye badi firm ki jagah chhoti firms ke liye maayne nahi rakhti, bas badi pehle rakhi jaayein. Agar pehle shard par 1 ki 3 firms rakh dete, to 7 aur 7 bachte: 8 ki firm ke liye koi jagah nahi.

### Brute force

Har firm har shard par ja sakti hai: 20 firms aur 5 shards par lagbhag 95 million million tareeke.

### Optimal

Kinds par aur 1 se upar pieces par loop chalao. Pieces ki jo ginti `giant_by` me nahi aati use chhodo. Baaki ke liye piece wale aur bina piece wale shard ke khaali blocks nikaalo: `night` aur `room` jitna chhodte hain usme se chhota. Saari chhoti firms ek jaisi badhti hain, isliye har shard ke liye ek number kaafi hai. Budget me jitne shards aayein utne lo aur firms rakho, sabse badi pehle. Kisi ko jagah na mile to is kind aur itne pieces ke saath koi placement hai hi nahi.

## Code likho

Input padho, `plan` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(kinds · shards² · firms) hai aur extra space O(shards + firms) hai.

Aam galti: Badi firm ko khaas maan kar uske apne shards dena. Uske pieces shard ko kam hi bharte hain, aur khaali hissa har mahine ka kharcha hai.

**Ek badi firm ko kaato, bahut si chhoti uske paas rakho, aur dono ko agle saal ke size se naapo.**
