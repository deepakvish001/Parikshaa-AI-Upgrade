## Samasya

**Har piece ke ek tag ko type wale spans mein badlo, aur wo spans poore words mein likho.**

```text
Input                                              Output
2                                                  3
6                                                  HOUSE 0 0 12
12 ram ##pur road nag ##pur                        STREET 1 2 rampur road
B-HOUSE B-STREET I-STREET I-STREET B-CITY I-CITY   CITY 3 3 nagpur
5                                                  3
shop 4 pat ##na bihar                              HOUSE 1 1 4
O I-HOUSE I-CITY I-CITY I-STATE                    CITY 2 2 patna
                                                   STATE 3 3 bihar
```

Sample 1 ke doosre label mein model ne `B` kabhi nahi likha, par type HOUSE se CITY aur phir STATE hota hai, isliye teen spans khulte hain.

## Samasya samjho

- `I` ke liye sirf theek pehle wala piece maayne rakhta hai: beech ka `O` span band kar deta hai.
- Word ka ek bhi piece span mein ho to poora word us span ka hai.
- Baad wala span apna pehla word kho sakta hai, ya sab kuch.

> **Note:** Asli models bina `B` ke `I` likh dete hain. Kuch tools aise spans hata dete hain, kuch yahan ki tarah theek kar lete hain. Alag rule wale do logon ko ek hi output se alag score milta hai.

## Hal tak pahuncho

### Example 1: ek word, do maalik

Pieces `sur ##at fort`, tags `B-CITY I-FORT I-FORT`. Pieces mein spans: CITY 0 se 0, FORT 1 se 2. Words mein CITY ke paas word 0 hai aur FORT ko words 0 aur 1 chahiye. Word 0 ja chuka hai, isliye FORT ke paas sirf `fort` bachta hai.

**Kyun ye example?** Isse dikhta hai ki span word ke beech se bhi shuru ho sakta hai.

### Brute force

Har span ke liye saare words dobara dekho ki kaunse uske hain. 50,000 pieces aur hazaaron spans par ye bahut dheema hai.

### Optimal

Ek pass, jo pichhle piece ka type yaad rakhta hai, spans ko pehle aur aakhri piece se banata hai. Bina `##` wale pieces ki running count har piece ko uska word deti hai. Aakhri pass diye gaye aakhri word ka number rakhta hai, aur har span uske baad se shuru hota hai.

## Code likho

Input padho, `read_label` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Har `I` par span ko aage badha dena. Tab gali aur sheher ek hi hissa ban jaate hain.

**Pehle spans ko pieces mein tay karo, phir har word ka maalik.**
