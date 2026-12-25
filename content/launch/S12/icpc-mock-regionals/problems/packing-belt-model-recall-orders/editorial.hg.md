## Samasya

**Parts ki ek line sambhalo jisme parts peeche judte hain, kisi bhi end se uthte hain, aur model ke hisaab se recall hote hain.**

```text
Input   Output
8       2 -1 2
1 5
1 7
1 5
4 5
2 0
3 0
1 5
1 9
```

Part 1 aur 3 model 5 ke hain, to recall unhe hata deta hai. Packer ke liye sirf part 2 bachta hai. Baad me rakhe do parts, number 4 aur 5, aakhir tak rehte hain.

## Samasya samjho

- Part ka number batata hai ki wo belt par kab aaya.
- Recall sirf pehle se maujood parts par lagta hai.
- Output ka aakhri number sirf live parts ginta hai.

> **Note:** Beech me pada recalled part end par pahunchne tak kuch nahi karta.

## Hal tak pahuncho

### Example 1: peeche wale parts par recall

Models 1, 2, 2 rakho, phir model 2 recall karo. Live count 3 se 1 ho jata hai. Ab inspector peeche dekhta hai: part 3 ka number 3 hai, jo recall mark 3 se bada nahi, to use phenk do. Part 2 bhi aise hi jata hai. Part 1 live hai aur diya jata hai.

**Kyun ye example?** Isme dikhta hai ki ek take kai dead parts phenk sakta hai, par har part ek hi baar phenka jata hai.

### Brute force

Seedhi list rakho aur har recall par filter karo. 50000 parts aur 50000 recalls par karib 2.5 billion steps.

### Optimal

Har model ke liye uske latest recall ke waqt ke sabse naye part ka number rakho. Part ka number us mark se bada na ho to wo dead hai. Belt ko head index wala array rakho, taaki dono end saste hon. Uthate waqt dead parts phenkte jao jab tak live part na mile. Har model ka live count aur ek total rakho; recall model ka count ghatata hai. Har part ek baar aata aur ek baar jata hai, to time linear hai.

## Code likho

Input padho, `serveBelt` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:packing-belt-model-recall-orde-run]]

Time complexity O(q) hai aur extra space O(q) hai.

Aam galti: model par sirf haan ya na wala recall flag lagana. Tab us model ke baad me aane wale parts bhi dead dikhte hain.

**Jab beech se hatana mehenga ho, to mark karo aur ends par safai karo.**
