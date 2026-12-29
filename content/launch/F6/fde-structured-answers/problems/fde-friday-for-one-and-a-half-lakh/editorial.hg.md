## Samasya

**Dates aur rakam ke kuch tay forms ko values banao, aur baaki sab ko `None` kaho.**

```text
Input                                                                           Output
2                                                                               {"date": "2027-01-01", "paise": 15000000}
{"when": "Friday", "budget": "1.5 lakh", "sent_on": "2026-12-29"}               {"date": "2027-03-03", "paise": 4500000}
{"when": "3rd March 2027", "budget": "Rs. 45,000/-", "sent_on": "2026-12-29"}
```

Weekday message ke agle din se gina jaata hai. Rakam se commas aur nishaan hat jaate hain aur wo poore paise ban jaati hai.

## Samasya samjho

- `sent_on` gaayab saal deta hai aur "tomorrow" ka matlab.
- `None` achha nateeja hai: desk ek chhota sawaal poochega.
- Din pehle aata hai kyunki is desk ke customers aise likhte hain.

> **Note:** Doosra desk mahina pehle likh sakta hai. Customer se poocho kaunsa hai; jab dono numbers 13 se kam hon to sirf data se pata nahi chalta.

## Hal tak pahuncho

### Example 1: 10 May 2027 ko bheja message

"9 May" is saal beet chuka hai, isliye 9 May 2028. "10 May" aaj hai aur chalega. "Mon": 10 May 2027 Monday hai, isliye 17 May. "0.29 k" 29 paise guna 1,000 hai, yaani 29,000 paise.

**Kyun ye example?** Isme do alag seemayein dikhti hain: date usi din ki ho sakti hai, weekday nahi.

### Brute force

Har din ko likhne ke saare tareeke table mein likho aur calendar mein chalo jab tak wo din na aaye. Is par bharosa aasaan hai, par 29 February ke liye aath saal tak chalna padta hai.

### Optimal

Pehle text ko saade roop mein lao. Phir kuch forms dekho, har ek poore text se. Paise ke liye point ke pehle aur baad ke digits poore numbers ki tarah lo aur ant mein guna karo. Bina saal ki date ke liye saal badhate jao jab tak wo ho aur message se pehle na ho.

## Code likho

Input padho, `read_words` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) per case hai aur extra space O(1) hai.

Aam galti: Text ke andar pattern dhoondhna. Tab "40-50k" 40 rupees ban jaata hai, aur kisi ko pata nahi chalta.

**Jo pakka pata hai wahi padho, baaki poocho.**
