## Samasya

**Sahi letters ko diye gaye chances se utne hi achhe barabar guess ka size nikalo, har message ka aur saare letters ka.**

```text
Input                Output
2                    2.000000000 16.000000000
2                    3.363585661
3 1                  2.000000000
0.5 0.5 0.5 0.0625   2.000000000
1
2
1 0.25
```

0.5 ke teen chances 2 letters mein se guess karne jaise hain; akela 0.0625 matlab 16 mein se guess.

## Samasya samjho

- Sirf us letter ka chance ginta hai jo sach mein aaya.
- Aakhri number saare letters ko barabar maanta hai, wo kisi bhi message mein hon.
- Jawab 1 aur 1,000,000 ke beech hai, par andar ka product float ki had se kahin bada ho sakta hai.

> **Note:** Is number ko perplexity kehte hain, aur language models ki tulna isi se hoti hai.

## Hal tak pahuncho

### Example 1: ek achha message aur ek bura letter

Message 1 ke chances 0.5, 0.5 hain aur message 2 ka 0.125. Akele wo 2 aur 8 dete hain. Saath mein product 2 x 2 x 8 = 32 hai, aur cube root 3.175. 2 aur 8 ka mean 5 kehta.

**Kyun ye example?** Teen mein se do letters aasaan hain, isliye sahi jawab 8 se zyada 2 ke paas hai.

### Brute force

Kisi bhi size ke poore numbers se exact guna karo. Ye sahi hai, par number har letter ke saath badhta hai, isliye 80,000 letters par million bits ke dheeme guna hote hain.

### Optimal

Product ka logarithm, logarithms ka sum hota hai. Har chance ka minus logarithm ek baar lo. Lengths ke running sum se pata karo ki har message kahan shuru hota hai, aur har hisse ka sum lo. Length se bhaag do aur exponential lagao. Saare letters ke liye kul sum ko letters ki ginti se bhaag do.

## Code likho

Input padho, `guess_sizes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(L) hai aur extra space O(L) hai.

Aam galti: Messages ke apne jawabon ka average lena. Tab ek letter ka message hazaar letters wale jitna weight paata hai.

**Logarithm jodo, letters se bhaag do, aur logarithm ko sirf ant mein ulta karo.**
