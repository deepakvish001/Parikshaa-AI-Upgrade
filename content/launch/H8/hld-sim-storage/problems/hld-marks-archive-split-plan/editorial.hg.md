## Samasya

**Shuru ke shards, ant ke shards aur split ka saal dhoondo jo har saal ka bojh utha lein, kam data move karein aur sabse saste hon.**

```text
Input
2
{"years": 5, "gb_first": 1200, "gb_year": 500, "rps_first": 1000, "rps_year": 300, "shard_gb": 500, "shard_rps": 1000, "move_gb": 1700, "price": 10, "budget": 340}
{"years": 5, "gb_first": 1200, "gb_year": 500, "rps_first": 1000, "rps_year": 300, "shard_gb": 500, "shard_rps": 1000, "move_gb": 700, "price": 10, "budget": 360}

Output
{"now": 5, "later": 8, "split_year": 2}
size:ok load:ok moved:ok cost:ok
{"now": 4, "later": 8, "split_year": 1}
size:ok load:ok moved:ok cost:ok
```

Move hone wale data ki limit kam hote hi plan 5 phir 8 shards se badal kar 4 phir 8 ho jaata hai, ek saal pehle.

## Samasya samjho

- Split se pehle ka aakhri saal shuruaat ka size tay karta hai, sabse aakhri saal ant ka.
- Jaldi kiya split kam move karta hai, kyunki data kam hota hai, par bada number phir zyada saal tak chukana padta hai.
- Kitna data move hoga ye dono numbers milkar tay karte hain, unke beech ka farak nahi.

> **Note:** Kai systems data ko chhote hisson ki ek tay ginti me kaat dete hain aur poore hisse move karte hain, jisse kam move hota hai. Ye model dikhata hai ki wo aisa kyun karte hain.

## Hal tak pahuncho

### Example 1: 6 shards se aage

Maan lo 3000 GB 6 shards par hain aur 8 chahiye. 6 aur 8 ka least common multiple 24 hai, isliye 24 me se 6 hisse rehte hain aur 2250 GB move hote hain. 9 shards par wo 18 hai, 6 hisse rehte hain aur 2000 GB move hote hain. 12 shards par aadha rehta hai aur 1500 GB move hote hain.

**Kyun ye example?** Zaroorat se ek shard zyada lene par hi 250 GB bach jaate hain, aur wo double karne se bahut sasta hai. Aise plan aasaani se chhoot jaate hain.

### Brute force

`now` ki 64 values, `later` ki 64 aur 10 saal milakar har case me 40960 plan bante hain, aur har ek saare saalon se guzarta hai.

### Optimal

Pehle har saal ke sabse kam shards nikaalo. Aakhri number par shuru se chalna hamesha ek plan hai, jab tak wo zyada se zyada 64 ho, isliye usi se shuru karo. Phir har `split_year` ke liye `now` ko uski sabse chhoti ginti se upar badhao, aur har `now` ke liye `later` ko bhi. Pehla `later` jo kaafi kam data move kare, wahi is `now` ke liye sabse sasta hai. Jaise hi daam ab tak ke sabse achhe se behtar na rahe, aage badho.

## Code likho

Input padho, `plan` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(years · 64²) hai aur extra space O(years) hai.

Aam galti: Dono hisson ke liye sabse kam shards lena. Dono numbers ek doosre se mel bhi khaane chahiye, warna split lagbhag poora archive move kar deta hai.

**Aaj ke shards ki ginti chunte samay agli ginti bhi socho, kyunki kitna data move hoga ye dono milkar tay karte hain.**
