## Samasya

**Aisa tag banao jo code ki har jagah ke calls ko number de aur template ka text type kiya hua chhape.**

```text
Input   Output
3       take 1 | scene 4 shot 2
1|4|2   take 1 | scene 4 shot 2
2|4|2   take 2 | scene 4 shot 3
1|4|3
```

Query 1 aur 3 jagah 1 chalati hain, isliye unhe take 1 aur 2 milte hain. Query 2 jagah 2 chalati hai, same words wali alag jagah, aur wo take 1 se shuru hoti hai.

## Samasya samjho

- Jagah matlab source mein likha ek template literal, uska text nahi.
- Ginti calls ke beech function ke bahar rehni chahiye.
- Backslash sequences board par characters ki tarah dikhte hain.

> **Note:** values raw text ka hissa nahi hain; wo bina badle daali jaati hain.

## Hal tak pahuncho

### Example 1: do camera

Camera A ki line chalti hai, phir camera B ki same line, phir A ki dobara. A ka array map ke liye naya hai, to use 1 milta hai. B ka array alag object hai, use bhi 1 milta hai. A ka array wahi object bankar aata hai, mil jaata hai aur 2 paata hai. Text ko key banate to teeno 1, 2, 3 hote.

**Kyun ye example?** pehchaan aur barabar text ek cheez nahi hain.

### Brute force

Array aur ginti ke jode list mein rakho aur ek ek karke `===` se milao. `Map` yahi lookup tumhare liye karta hai, array hi key hota hai.

### Optimal

JavaScript code ke har template literal ke liye `strings` array ek baar banata hai aur wahan se har call par wahi object deta hai. Isliye `takes.get(strings)` us jagah ki ginti deta hai. Text ke liye `strings.raw` par chalo aur har value do hisson ke beech rakho.

## Code likho

Input padho, `slate` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total length) hai aur extra space O(places) hai.

Aam galti: `strings.join()` ko key banana, ya `strings[i]` lena, jahan `\n` pehle hi line break ban chuka hai.

**Tag apni call site yaad rakh sakta hai, kyunki site har baar wahi array deti hai.**
