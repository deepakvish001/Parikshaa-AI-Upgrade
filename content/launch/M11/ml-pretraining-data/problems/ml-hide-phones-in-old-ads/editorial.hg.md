## Samasya

**Line ke har e-mail aur har phone ko maximal runs par pakke rules se ek mark se badlo, aur dono ki ginti karo.**

```text
Input                                        Output
1                                            Room to let near Lal Bagh call <PHONE>
2                                            Write to <EMAIL> for details
Room to let near Lal Bagh call 9845012345    1 1
Write to rent.desk@citypost.in for details
```

9845012345 10 digits ki ek run hai jo 9 se shuru hoti hai, isliye phone; rent.desk@citypost.in mein ek @ aur uske baad do saaf tukde hain, isliye e-mail.

## Samasya samjho

- Run maximal hai: use kisi taraf lamba nahi kiya ja sakta.
- Address run ke ant ke dots sentence ke hain, address ke nahi.
- E-mails pehle mask hote hain, isliye unke digits kabhi phone nahi gine jaate.

> **Note:** Asli data pipelines aisi details isliye chhupati hain kyonki language models training mein dekhi durlabh strings ko jaise ka taisa dohra sakte hain. Rules simple aur pakke rakhe jaate hain taaki ek page hamesha ek hi tarah saaf ho.

## Hal tak pahuncho

### Example 1: matrimonial page ki ek line

"Contact 98450123456 or +918045671234 or meera@post.in." Pehli run mein 11 digits: phone nahi. Doosri + aur 91 se 12 digits, teesra digit 8: phone. Address run dot par khatam hoti hai, wo hata do; meera@post.in e-mail hai. Nateeja: ek e-mail, ek phone.

**Kyun ye example?** Isme har tarah ka ek lagbhag-wala case asli ke saath hai.

### Brute force

Characters par chalo, har run banao, aur use haath se jaancho. Ye line ki lambai mein pehle se linear hai, aur kaafi tez.

### Optimal

Wahi do pass regular expressions se: ek pattern maximal address runs ke liye aur ek optional plus aur maximal digit run ke liye. Replace functions rules lagate hain aur ginti karte hain.

## Code likho

Input padho, `mask_line` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(length of the line) hai aur extra space O(length of the line) hai.

Aam galti: Kahin bhi das digits dhoondhna. 98765432108765432109 ke andar ye do phone pakad leta hai, par ye 20 digits ki ek run hai aur phone bilkul nahi.

**Pehle text ko maximal runs mein kaato, phir har poori run ko jaancho.**
