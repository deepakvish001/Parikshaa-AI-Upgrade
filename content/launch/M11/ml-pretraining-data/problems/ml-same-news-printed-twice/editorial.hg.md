## Samasya

**Pages kram se padho aur har ek ko exact copy, near copy ya rakha gaya batao, sirf rakhe pages se milakar.**

```text
Input                                   Output
1                                       keep
4 2 50                                  exact 1
Rain floods the old bazaar road         near 1
RAIN floods the old bazaar road         keep
Rain floods the old bazaar road again
Mill strike ends after ten days
```

Page 2 lowercase ke baad page 1 ke barabar hai. Page 3 page 1 ke saare 5 word jode share karta hai aur ek jodta hai, isliye J = 5/6, aadhe se upar. Page 4 koi joda share nahi karta.

## Samasya samjho

- Exact copies normalised word lists par pakdi jaati hain, kisi shingle se pehle.
- Shingles ek set hain: dohrayi runs ek baar gini jaati hain.
- Barabar similarity par pehle rakha page jeetta hai.

> **Note:** Duplicate text model ko ratta lagwata hai aur compute barbaad karta hai. Exact copies hash se saste mein pakdi jaati hain; near copies ke liye similarity chahiye, aur word shingles ka Jaccard aam tareeka hai.

## Hal tak pahuncho

### Example 1: teen chhote notice

k = 1, p = 50. Page 1 "a b c", rakha gaya. Page 2 "a b d": 4 mein se a, b common, J = 0.5, near 1. Page 3 "b d e": sirf page 1 se milaya, 5 words mein b common, J = 0.2, rakha gaya, chahe page 2 se zyada milta ho.

**Kyun ye example?** Ye dikhata hai ki hataye pages reference kyon nahi bante.

### Brute force

Har rakhe page ke liye shingle lists jode dar jode milao. 60 words ke 400 pages par ye lagbhag 80,000 page jode guna 3,600 shingle jode hain, bahut dheema.

### Optimal

Ek regular expression se normalise karo, exact copies ke liye word tuple se rakhe page tak dictionary rakho, aur har rakhe page ka shingle set store karo. Naye page ke liye set intersection common ginti deta hai, union sizes se milta hai, aur saare comparison poore numbers mein hain.

## Code likho

Input padho, `dedup_pages` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n^2 · s) hai aur extra space O(n · s) hai.

Aam galti: Hataye gaye pages ko references ki list mein jod dena; tab chhote edits ki chain apni asli pehli copy tak kabhi nahi pahunchti.

**Normalise karo, exact jaancho, phir sets ko sirf rakhe pages se milao.**
