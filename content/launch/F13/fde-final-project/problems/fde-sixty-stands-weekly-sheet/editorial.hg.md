## Samasya

**Chhapi hui jaisi dikhne wali sheet ko saaf stands aur un rows ki list mein badlo jinhe kisi ko theek karna hai.**

```text
Input
1
{"export": "Weekly sheet;printed by Meenal\nStand;Place;Permit;Valid till;Cycles\n7;Lake Gate;CP-114;31/03/2027;24\n12;Old Market;CP-120;30/06/2027;\ns 3;Fish Market;cp 131;31/02/2027;9\nS-020;Law College;CP140;1-7-2027;15\nTotal;;;;48"}

Output
{"bad": [{"row": 4, "stand": "S-012", "why": ["cycles"]}, {"row": 5, "stand": "S-003", "why": ["valid_till"]}], "stands": {"S-007": {"cycles": 24, "permit": "CP-114", "place": "Lake Gate", "valid_till": "2027-03-31"}, "S-020": {"cycles": 15, "permit": "CP-140", "place": "Law College", "valid_till": "2027-07-01"}}}
```

Sample 1 mein title row, row 2 hai. Row 4 mein cycles ka number nahi hai aur row 5 mein aisa din hai jo hota hi nahi, isliye dono bad hain. Total wali row chhod di jaati hai.

## Samasya samjho

- `row` wahi number hai jo Meenal ko apni sheet mein dikhta hai, isliye title rows aur khaali rows bhi gini jaati hain.
- `why` mein har galti hai, taaki wo row ek hi baar theek kare.
- Permit na hona stand ke baare mein ek sach hai, row ki galti nahi.

> **Note:** Aage ke steps isi shape par bharosa karte hain. Yahan lagaya hua andaaza, jaise missing number ke liye 0, wahan sach jaisa dikhega.

## Hal tak pahuncho

### Example 1: do stands ki sheet

Row 1 title row hai. Row 2 hai `7;"Lake Gate; east";-;soon;12`: quotes place ko poora rakhte hain, permit nahi hai, isliye `soon` dekha hi nahi jaata, aur row sahi hai. Row 3 hai `7;Lake Gate;cp 114;1-4-2027;14`: wahi stand neeche dobara, isliye uski values pehli ko badal deti hain.

**Kyun ye example?** Ismein cell ke andar `;` hai, bina permit ka stand hai aur ek dohraaya hua stand hai.

### Brute force

Letters par chalo aur yaad rakho ki quotes ke andar ho ya nahi. `;` ya line break sirf bahar kaatta hai. Ye bhi linear hai, par quotes ka har rule khud sahi likhna padta hai.

### Optimal

`csv.reader` `;` ke saath cells ki rows deta hai, tab bhi jab cell mein line break ho. Har cell saaf karo, title rows pehchaano, aur title se cell ka dict banao, taaki columns ka kram maayne na rakhe. Phir fields ek ek karke check karo aur galtiyan jama karo. Bina galti ki row stands ke dict mein likhi jaati hai, aur usi stand ki neeche wali row use badal deti hai.

## Code likho

Input padho, `read_export` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Text ko pehle line breaks par kaatna. Mahino tak chalta hai, jab tak koi address do lines mein na likh de; phir ek stand do tooti rows ban jaata hai aur uske baad ke saare row numbers galat ho jaate hain.

**Pehle pata karo ki rows aur cells kahan khatam hote hain, phir poocho ki unka matlab kya hai.**
