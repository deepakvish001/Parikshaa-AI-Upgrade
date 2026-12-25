## Samasya

**Gate se jude theek k enclosures chuno jinka joy minus chalna sabse zyada ho.**

```text
Input        Output
5 3          17
2 1 9 20 4
1 2
1 3
2 1
3 5
```

1, 2 aur 4 dekhne par 23 joy aur 6 metre hain, yaani 17. Baaki allowed chunav 2 aur -1 dete hain.

## Samasya samjho

- Dekhe gaye enclosures hamesha gate ke saath ek juda group banate hain.
- Group ka har path do baar chala jaata hai.
- Count k me gate shaamil hai.

> **Note:** Wapas aana zaroori hai, isliye har use hua path apni length ka do guna leta hai, order chahe jo ho.

## Hal tak pahuncho

### Example 1: do paths wala gate

Gate ka joy 1 hai aur do padosi: A joy 10, path 2, aur B joy 7, path 1. k barabar 2 par A se 1 + 10 - 4 = 7 aur B se 1 + 7 - 2 = 6. To A chunte hain.

**Kyun ye example?** Yahan bada joy jeetta hai, par lamba path chunav palat sakta hai.

### Brute force

k enclosures ka har set try karo aur sirf jude hue rakho. Sets n choose k ki tarah badhte hain, har limit se bahar.

### Optimal

Har enclosure ke liye rakho ki uske subtree se theek c enclosures (khud samet) dekhne par best score kya hai. Shuru me c barabar 1. Bade number se neeche chalo, taaki child pehle khatam ho. Child ko jodte waqt parent ke paas ke aur child se aane wale counts ka har split try karo aur path ki do guni length ghatao. Child na lena purani value rakhta hai. Table ko k aur subtree size tak seemit rakho, tab kul kaam kareeb n guna k hai.

## Code likho

Input padho, `bestTour` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:zoo-tour-exactly-k-enclosures-run]]

Time complexity O(n · k) hai aur extra space O(n · k) hai.

Aam galti: path ko sirf ek baar charge karna, ya har child ke liye saare n counts par loop chalana.

**Count limit wale tree me child tables ko ek-ek karke jodo.**
