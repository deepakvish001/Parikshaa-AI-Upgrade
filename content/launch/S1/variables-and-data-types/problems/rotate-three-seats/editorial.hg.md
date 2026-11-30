## Samasya

**3 judges seat 1, 2 aur 3 me baithte hain. Sab ek seat baayein khisakte hain, aur seat 1 wale judge ghoom kar seat 3 par aate hain. Badge pehle se `seat1`, `seat2`, `seat3` me hain. Ek `temp` se values khisakao aur `seat1 seat2 seat3` chhapo.**

```text
Input:  11 22 33
Output: 22 33 11
```

22 seat 2 se seat 1 par jaata hai, 33 seat 3 se seat 2 par, aur 11 aakhir me jaata hai.

## Samasya samjho

Ye `swap-bench-partners` wala swap hai, ek dabba bada ho kar. Khatra wahi hai: assignment purani value mita deta hai. 3 dabbon ke saath aapko sochna hai ki kaunsi value khatre me hai, aur kab.

**Input.** Ek line me 3 poore numbers. Starter ne inhe pehle hi `seat1`, `seat2` aur `seat3` me padh liya hai.

- Kya do badge same ho sakte hain? **Nahi.** Sab 3 alag hain.
- Ye kitne bade hain? 1 se 1000 tak, isliye `int` kaafi hai.

**Output.** Ek line: naya `seat1`, naya `seat2`, naya `seat3`, ek-ek space ke saath.

**Process.** Har variable me move ke **baad** wahan baithne wale judge ka badge hona chahiye:

- naya `seat1` = purana `seat2`
- naya `seat2` = purana `seat3`
- naya `seat3` = purana `seat1`

> **Note:** Yahan "baayein" matlab seat 1 ki taraf. Seat 2 wale judge seat 1 par jaate hain. Code se pehle sample ke saath disha zor se bolo, kyunki ulti disha bhi ek theek-thaak dikhne wala jawab deti hai.

Solution ki shakal ye hai:

```text
READ seat1, seat2, seat3     (already done by the starter)
ROTATE left by one
PRINT seat1, " ", seat2, " ", seat3
```

## Hal tak pahuncho

Chalo kuch inputs haath se try karte hain.

**Udaharan 1:** `11 22 33` → `22 33 11`

Kyun ye example? Ye sample hai. Badge kram me hain, isliye aap har ek ko baayein khisakte dekh sakte ho.

**Udaharan 2:** `7 450 96` → `450 96 7`

Kyun ye example? Badge kram me nahi hain. Move seats par nirbhar hai, is par nahi ki kaunsa number bada hai. Jo program sort ya tulna kare wo galat hoga.

**Udaharan 3:** `4 5 6` → `5 6 4`

Kyun ye example? Ye humara anti test hai. Daayein ghumane se `6 4 5` milta hai, aur bina `temp` wala version `5 6 5` deta hai. Dono sahi jawab se alag hain.

**Udaharan 4:** `1 1000 2` → `1000 2 1`

Kyun ye example? Sabse chhota aur sabse bada badge paas-paas baithe hain. Output me alag lambai ke numbers hain, aur space ab bhi unhe saaf alag karte hain.

Dry run me hum Udaharan 1 follow karenge, kyunki ye wo sample hai jo aap dekh sakte ho.

**Observations.**

- Har judge khisakta hai, par sirf ek judge "chhalaang" lagata hai: seat 1 wala, jo doosre sire par jaata hai.
- Agar hum dabbe `seat1`, `seat2`, `seat3` ke kram me likhein, to har nayi value aise dabbe se padhi jaati hai jo abhi likha **nahi** gaya, aakhri ko chhod kar. Isliye sirf purane `seat1` ko bachana hai.
- 3 baar ghumane se sab wapas shuru ki jagah aa jaate hain.

### Brute force

Sabse seedha tareeka koi variable nahi badalta. 3 badge ek list me rakho, phir usse nayi seating banao: list ka doosra item, phir teesra, phir pehla.

```text
seats ← [seat1, seat2, seat3]
after ← [seats[1], seats[2], seats[0]]
PRINT after[0], after[1], after[2]
```

Ye sahi line chhaapta hai. Par variables `seat1`, `seat2`, `seat3` me ab bhi purani seating hai. Agar agle round me phir ghumana ho, to program ko sab dobara banana padega. Hum chahte hain ki dabbe khud nayi seating rakhein.

### Optimal

Dabbe baayein se daayein likho, aur wo ek value bachao jo kho jaati.

```text
temp  ← seat1      (save 11)
seat1 ← seat2      (seat1 is 22)
seat2 ← seat3      (seat2 is 33)
seat3 ← temp       (seat3 is 11)
PRINT seat1, seat2, seat3
```

Ye ek extra dabbe ke saath 4 assignment hain. Har line aisa dabba padhti hai jisme ab bhi purani value hai: `seat2` badalne se pehle, `seat3` badalne se pehle, aur `temp`, jo pehli line ke baad kabhi nahi badalta.

**Ek galat raasta.** `temp` ke bina learner `seat1 = seat2; seat2 = seat3; seat3 = seat1;` likhta hai. Ise `4 5 6` ke saath follow karo. Pehli line ke baad `seat1` 5 hai aur 4 chala gaya. Aakhri line `seat1` copy karti hai, jo ab 5 hai. Output `5 6 5` hai: ek judge kho gaya aur doosra 2 seat par baitha hai. **Seekh: jab aap dabba overwrite karte ho, uski purani value chali jaati hai, isliye agar wo abhi chahiye to pehle bachao.**

**Ek aur galat raasta.** Learner `seat3` bachata hai aur ulti taraf khisakata hai: `temp = seat3; seat3 = seat2; seat2 = seat1; seat1 = temp;`. Ye code **daayein** ghumane ke liye sahi hai aur `6 4 5` chhaapta hai. Judge Wrong Answer kehta hai. Kadam theek the; disha nahi. Submit se pehle sample par disha check karo.

> **Note:** Kisi bhi rotation ka accha niyam: us dabbe se likhna shuru karo jiski purani value aap `temp` me bachate ho, phir har dabba uske padosi se bharo, aur `temp` se khatam karo. Agar `seat1` se shuru karte ho, to `seat1` bachao.

## Code likho

Agar trace saaf hai, to code 4 assignment aur ek print hai. Submit se pehle ye check karo:

- Kya `temp = seat1` bilkul pehla assignment hai?
- Kya har line aisa dabba padhti hai jo abhi badla nahi (ya `temp`)?
- Kya `seat3` ko value `temp` se mil rahi hai, `seat1` se nahi?
- Kya disha baayein hai: kya sample `11 22 33` se `22 33 11` aata hai?
- Kya numbers ke beech bilkul ek space hai?

[[code-tabs]]

> **Note:** 3 values ke saath bhi ye sirf ek extra dabba hai. Rotation ke liye kabhi do temp nahi chahiye, kyunki kisi bhi pal sirf ek purani value khatre me hoti hai.

## Jaancho aur seekho

Chalo sample `11 22 33` par code ka dry run karte hain.

[[visual:seat-rotate-dry-run]]

| Kadam | seat1 | seat2 | seat3 | temp | chhapa |
|---|---|---|---|---|---|
| read | 11 | 22 | 33 | – | – |
| `temp = seat1` | 11 | 22 | 33 | 11 | – |
| `seat1 = seat2` | 22 | 22 | 33 | 11 | – |
| `seat2 = seat3` | 22 | 33 | 33 | 11 | – |
| `seat3 = temp` | 22 | 33 | 11 | 11 | – |
| print | 22 | 33 | 11 | 11 | `22 33 11` |

Row 3 aur 4 dekho. Har baar do seat thodi der ke liye ek hi badge dikhati hain. Khisakane ke beech me ye normal hai. Zaroori ye hai ki badge 11 kabhi sirf aise dabbe me nahi hai jo overwrite ho: wo `temp` me surakshit hai.

**Time complexity (samay) kya hai?** O(1). 4 assignment aur 1 print hain, badge kuch bhi hon.

**Space complexity kya hai?** O(1). Ek extra dabba, `temp`.

**Dilchasp observations.**

- Swap 2 dabbon ka rotation hai. 3 dabbon ke rotation ko bas ek aur assignment chahiye.
- Rotation 3 baar chalane se wapas `11 22 33` milta hai. Isse aap haath se apna code test kar sakte ho.
- Yahi pattern kitne bhi dabbe ghuma sakta hai: pehla bachao, baaki khisakao, bachi value aakhir me rakho.

**Aam galtiyan.**

- `temp` ke bina khisakana, jo pehle judge ko kho deta hai.
- Baayein ki jagah daayein ghumana.
- `seat1` ko badalne ke baad `temp` me bachana.
- C++ ya Java me phir se `int seat1 = seat2;` likhna, jo naya dabba banane ki koshish karta hai.

**Related sawaal.** 2 dabbon wale version ke liye `swap-bench-partners` par wapas jao. Phir `exchange-house-captains` try karo, dabbon ke beech values khisakane ka ek aur sawaal.

**Interview follow-up.** 3 seats ko daayein kaise ghumaoge? `seat3` ko `temp` me bachao, phir daayein se bharo: `seat3 = seat2`, `seat2 = seat1`, `seat1 = temp`. Idea wahi hai; sirf shuru wala dabba badalta hai.

> **Note:** Har rotation wale sawaal me pehle "naya = purana" list likho (naya seat1 = purana seat2, aur aise hi). Code us list ko line se line follow karta hai.

**Jo value pehle overwrite hoti hai use bachao, baaki ko khisakao, aur bachi value aakhir me rakho: ek temp kaafi hai.**
