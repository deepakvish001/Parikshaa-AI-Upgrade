## Samasya

**Har raat sirf wo lines bhejo jinse bill badalna chahiye, aur bhare hue dino ko waise hi rehne do.**

```text
Input
1
{"nights": [{"locked": 0, "events": [{"truck": "GA-03", "day": 5, "minute": 600, "door": "open"}, {"truck": "GA-03", "day": 5, "minute": 640, "door": "shut"}]}, {"locked": 0, "events": [{"truck": "GA-03", "day": 5, "minute": 700, "door": "open"}, {"truck": "GA-03", "day": 5, "minute": 712, "door": "shut"}, {"truck": "GA-03", "day": 6, "minute": 500, "door": "open"}, {"truck": "GA-03", "day": 6, "minute": 505, "door": "shut"}]}, {"locked": 5, "events": [{"truck": "GA-03", "day": 5, "minute": 800, "door": "open"}, {"truck": "GA-03", "day": 5, "minute": 803, "door": "shut"}]}]}

Output
[[{"day": 5, "kind": "total", "minutes": 40, "truck": "GA-03", "version": 1}], [{"day": 5, "kind": "total", "minutes": 52, "truck": "GA-03", "version": 2}, {"day": 6, "kind": "total", "minutes": 5, "truck": "GA-03", "version": 1}], [{"day": 5, "kind": "extra", "minutes": 3, "truck": "GA-03"}]]
```

Sample 1 mein din 5 pehle 40 jaata hai, phir version 2 mein 52, aur bill bharne ke baad 3 ka extra. Teeno milkar 55 kehti hain, jo sach hai.

## Samasya samjho

- Late event total ko bada bhi kar sakta hai aur chhota bhi. Late `"shut"` khule hue time ko kaat deta hai.
- `total` purane ki jagah leta hai, `extra` usme judta hai. Lene wale ko pata hona chahiye ki kaunsa kya hai, isliye `kind` batata hai.
- Ab tak ka bill ek hi number hai: total use set karta hai aur extra use khiskata hai.

> **Note:** Ise banane se pehle customer ke saath do baatein tay karo: din kab se locked maana jaayega, aur bada extra aaye to use kaun dekhega.

## Hal tak pahuncho

### Example 1: rasoi mein doodh ki kitaab

Somvaar ko 3 litre likha gaya. Mangalvaar ko mili parchi kehti hai 1 aur: panna abhi khula hai, isliye 3 ki jagah 4 likha. 1 tareekh ko mahine ka bill bhar gaya. Ek aur parchi kehti hai ki ek bottle wapas hui thi: agle mahine mein -1 ki line jaati hai.

**Kyun ye example?** Isme khula panna, bhara hua mahina aur neeche ki taraf badlaav, teeno hain.

### Brute force

Har raat saare events se har din ko minute minute karke nikalo, aur pehle bheji saari lines jodo. Dheema hai par seedha, aur clerk tumhe aise hi check karega.

### Optimal

Events ko truck aur din ke hisaab se minute se door ke dict mein rakho, jo dobara aaye events khud nigal leta hai. Sirf wo keys nikalo jinki aaj khabar aayi. Ab tak ke bill se milao, aur `locked` dekh kar naya version ya farak chuno.

## Code likho

Ek `Bills` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(e · d log d) per case, for e events and d events in one truck's day hai aur extra space O(e) hai.

Aam galti: Late event ko purane number mein jod dena. Jodon se bana total aise theek nahi hota; use phir se nikalna padta hai.

**Sirf total nahi, events bhi rakho, aur lene wale ko batao ki line jagah leti hai ya judti hai.**
