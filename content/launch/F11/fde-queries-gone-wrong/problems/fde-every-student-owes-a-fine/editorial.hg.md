## Samasya

**Har student par `'dues'` ya `'clear'` lagao, fines ki table mein chahe jaisi ajeeb rows hon.**

## Samasya samjho

"Query ko kisi ne nahi chhua" ek ishaara hai. Wahi query doosra jawab de to data mein nayi tarah ki row aayi hai. Saturday ko bina card wale ek visitor ne magazine phaad di, aur uske fine ke `MEM_NO` mein NULL hai.

List ke saath `NOT IN` ka matlab hai: pehle se alag, **aur** doosre se alag, aur aage bhi. "NULL se alag" na true hai na false. Isliye poora test phir kabhi true nahi ho sakta, aur har student `ELSE` mein girta hai.

> **Note:** `WHERE` mein yeh galti khaali list deti hai, aur koi na koi dekh leta hai. `CASE` mein yeh poori list deti hai jisme shabd galat hai. Woh jawab jaisa dikhta hai.

## Hal tak pahuncho

**Kyun ye example?** Sample 1 mein student ka 1 unpaid fine, 1 paid fine aur visitor ka fine hai. Fine 83 hata do to purani query phir sahi ho jaati hai. Principal ke liye yahi tumhara saboot hai.

2 saal tak visitors turant bhar dete the, aur paid fine list tak pahunchta hi nahi tha. Galti tab tak soyi rahi jab tak pehle visitor ne paisa nahi roka.

Ab ulta poocho: kya is number ka unpaid fine **hai**? NULL kisi number ke barabar nahi, isliye visitor ka fine kisi ka nahi hai. `ELSE` mein ab bina nuksaan wala jawab hai.

## Code likho

Pehla tab `EXISTS` se poochta hai, doosra list theek karta hai, teesra ginta hai.

[[code-tabs]]

## Jaancho aur seekho

2 unpaid fines wala student (phir bhi 1 row), aur paid fine se pehle ka 1 purana unpaid fine try karo.

**Time complexity:** `M` students aur `F` fines ke liye, `MEM_NO` par index ho to lagbhag `O(M log F)`, aur na ho to `O(M · F)`.

**College ko pehle sahi list bhejo, samjhana uske baad.** Unka exam Thursday ko hai.
