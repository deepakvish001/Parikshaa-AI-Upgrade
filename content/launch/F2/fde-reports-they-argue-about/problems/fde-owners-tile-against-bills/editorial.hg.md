## Samasya

**Bills se May ki income dobara banao aur tile se jo farak hai use har gym ke liye naam wali wajahon se samjhao.**

## Samasya samjho

Koi jhooth nahi bol raha. Tile ek yaad hai: usme likha hai ki 31 alag raaton ko 2 baje table kaisi dikhti thi. Accountant aaj ki table padhte hain. Dono ke beech kuch bills der se type hue, kuch void hue, kuch practice ke the.

"Tumhara tile 50000 rupaye se galat hai" se jhagda shuru hota hai. "5000 practice, 125000 baad me void, 180000 der se type hua, baaki kuch nahi" se khatam hota hai.

> **Note:** Kisi number se compare karne se pehle poochho ki woh banta kaise hai: kaun si rows, kis waqt, aur kya woh kabhi peeche dekhta hai?

## Hal tak pahuncho

**Kyun ye example?** Sample 2 me bills job ke minute ke aas paas hain. 31 May ka bill jo 1 June ko 01:30 par type hua, tile me hai, jabki type hone ki date June ki hai. Jo 02:00:00 par type hua woh nahi hai.

Har bill se hum 2 sawaal poochhte hain: kya job ne ise dekha, aur kya ise ginna chahiye?

- dekha, ginna nahi chahiye: `tests` ya `voided`
- ginna chahiye, nahi dekha: `late`
- dono haan: koi farak nahi
- dono na: tab bhi koi farak nahi, jaise ek minute me void hua bill

Isliye `shown` me se pehla group ghatao aur doosra jodo to `rebuilt` aana chahiye. Jo bacha woh `unexplained` hai, aur sabse pehle wahi column dekho. Job do baar chali ho to wahin dikhta hai.

## Code likho

`desk IS 'TEST'` NULL desk ke liye saaf 0 deta hai. `=` likhoge to woh asli sales har jod se gayab ho jaayengi.

[[code-tabs]]

## Jaancho aur seekho

01:59:59 aur 02:00:00, month ki aakhri raat, aur bina tile wala gym test karo. **Time complexity:** `B` bills ke liye `O(B)` aur grouping.
