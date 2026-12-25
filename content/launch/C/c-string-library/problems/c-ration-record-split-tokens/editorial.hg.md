## Samasya

**Record ko entries mein aur har entry ko fields mein todo, phir gino, jodo aur sabse bada dhoondho.**

```text
Input        Output
2            1 0 200 rice
rice,5,40    0 1 0 -
dal 2 90 4
```

`rice,5,40` mein teen fields hain aur 5 guna 40 milta hai. `dal 2 90 4` mein chaar fields hain, to sirf bad ginti badhti hai.

## Samasya samjho

- Separators ke do level hain: bahar `;`, andar comma aur space.
- Bina field wala tukda entry hi nahi hai.

> **Note:** total `int` ki range paar kar sakta hai, isliye wo `long long` hai.

## Hal tak pahuncho

### Example 1: do entries aur ek khaali tukda

`tea 3 10;,;gur,2` lo. `strchr` pehla `;` dhoondhta hai aur wahan `\0` likhte hain. `tea 3 10` par `strtok` teen fields deta hai, amount 30. Agla tukda `,` hai: koi field nahi, to chhod do. Aakhri tukda `gur,2` do fields wala hai aur bad hai. Jawab `1 1 30 tea` hai.

**Kyun ye example?** isse dikhta hai ki bahar ki cut aur andar ka split ek doosre ko nahi chhedte.

### Brute force

Record ko character dar character padho aur ek ek field jama karo. Ye linear aur sahi hai, par har boundary khud sambhalni padti hai.

### Optimal

Current entry ke start ka pointer rakho. Agla `;` `strchr` se dhoondho, use `\0` se badlo, aur `strtok` ko sirf us tukde ko comma aur space separators se todne do. Fields gino, pehle teen rakho, aur pointer ko purane `;` ke aage le jao. Har character gine-chune baar hi dekha jaata hai.

## Code likho

Input padho, `read_record` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total length) hai aur extra space O(1) hai.

Aam galti: dono levels par `strtok` lagana. Andar ke loop ke baad `strtok(NULL, ";")` khatam ho chuki entry mein hi aage badhta hai aur kuch nahi paata, to ek hi entry padhi jaati hai. Saath hi, lambe record par loop condition mein `strlen` kabhi mat likho.

**Ek waqt mein ek hi `strtok` walk; bahar wala level kisi aur tareeke se kaato.**
