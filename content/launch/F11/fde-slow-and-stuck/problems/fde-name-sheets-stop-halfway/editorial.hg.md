## Samasya

**Wahi sheets chhaapo, par memory mein kisi bhi waqt thode hi naam hon.**

```text
Input
1
{"page": 2, "parts": [[["W-1", "Asha"], ["W-1", "Imran"], ["W-2", "Zoya"]], [["W-3", "Om"], ["W-3", "Kavita"]]]}

Output
{"printed": [["W-1", ["Asha", "Imran"]], ["W-2", ["Zoya"]], ["W-3", ["Om", "Kavita"]]], "said": {"blank": 0, "sheets": 3}}
```

Teen orders ke naam teen sheets bante hain. W-2 ki apni sheet hai jisme ek naam hai, kyunki uske baad wali row W-3 ki hai.

## Samasya samjho

- Kitni memory chahiye, ye `page` aur sabse lambe hisse par hai, file par nahi.
- Do cheezein sheet poori karti hain: aakhri khaali jagah bhar gayi, ya doosra order shuru hua.
- Order ek hisse se agle hisse mein ja sakta hai. Hisse ka ant sheet ke baare mein kuch nahi kehta.

> **Note:** "Chhote din mein chalta hai" hi wo nishaani hai jise dekhna hai. Program sahi hai, par sab kuch ant tak rakhta hai.

## Hal tak pahuncho

### Example 1: Jaipur ki ek shaadi, do do ke hisson mein padhi hui

`page` 3 hai. Pehla hissa Asha aur Ravi laata hai: do naam rukte hain. Doosra Meena aur Tara laata hai: Meena ke saath sheet bhar kar nikal jaati hai, aur Tara rukti hai. Phir file khatam, aur Tara ko aakhri sheet milti hai.

**Kyun ye example?** Isme teeno mauke dikhte hain: bhar gayi, abhi ruki hai, aur file ka ant.

### Brute force

Sab kuch padho, order se group karo, pages mein kaato. Sheets sahi hain, par pehli sheet chhapne se pehle bees lakh rows memory mein padi hain, aur system program ko band kar deta hai.

### Optimal

Abhi wale order ke bina chhape naamon ki ek list rakho. Har non-blank row ke liye, order naya ho to pehle list chhaapo, phir naam jodo, aur list mein `page` naam ho jaayein to phir chhaapo. Loop ke baad jo bacha hai wo chhaapo. Har read se pehle `page` se kam naam ruke hote hain, isliye limit hamesha rehti hai.

## Code likho

Input padho, `print_names` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) per night, for n rows hai aur extra space O(page + part), however long the file is hai.

Aam galti: Kaatne se pehle poora order jama karna. Har chhota test paas ho jaata hai, jab tak ek parivaar nau hazaar log na bulaaye.

**Sirf wahi rakho jo adhoora hai, baaki turant jaane do.**
