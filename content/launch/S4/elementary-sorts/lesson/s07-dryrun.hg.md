Chalo insertion sort haath se chalaate hain. Indore ka ek dukaandaar 7 boxes ko kg me wazan se line me lagata hai: `5 8 3 8 6 2 9`. **Insertion sort kitne single shifts karta hai?**

1 se 6 tak har i ke liye key `a[i]` hai. Jab tak `a[j] > key`, `j` ko i - 1 se baayen chalao, aur har aise box ko 1 place daayen shift karo. Phir key ko `j + 1` par rakho.

| i | key | shift hue boxes | kahan ruka | baad ki list | shifts | total |
|---|---|---|---|---|---|---|
| 1 | 8 | koi nahi | 5, bada nahi | 5 8 3 8 6 2 9 | 0 | 0 |
| 2 | 3 | 8, 5 | shuruaat | 3 5 8 8 6 2 9 | 2 | 2 |
| 3 | 8 | koi nahi | 8, barabar | 3 5 8 8 6 2 9 | 0 | 2 |
| 4 | 6 | 8, 8 | 5, bada nahi | 3 5 6 8 8 2 9 | 2 | 4 |
| 5 | 2 | 8, 8, 6, 5, 3 | shuruaat | 2 3 5 6 8 8 9 | 5 | 9 |
| 6 | 9 | koi nahi | 8, bada nahi | 2 3 5 6 8 8 9 | 0 | 9 |

Step 3 dekho. Key doosra 8 hai, aur uske aage wala box pehla 8 hai. `8 > 8` false hai, to scan turant rukta hai: doosra 8 pehle ke peeche hi rehta hai. Yahi stability hai, condition ke 1 character se tay hoti hai.

Step 5 dekho. Key 2 sabse chhoti hai, to wo apne aage ke saare 5 boxes ke paar shift hoti hai, aur scan isliye khatam hota hai kyunki `j` -1 tak pahunchta hai. Ye 1 step poore kaam ke aadhe se zyada karta hai.

Ab inversions gino: 5 3 aur 2 ke aage hai; pehla 8 3, 6 aur 2 ke aage; 3 2 ke aage; doosra 8 6 aur 2 ke aage; 6 2 ke aage. Ye 2 + 3 + 1 + 2 + 1 = 9 hai, kul shifts ke barabar.

Player me chamakti cell wo hai jahan key utri, outline wali cell wo box hai jisne scan roka, aur tick wali cells sorted hissa hain. Play dabane se pehle aakhri 4 columns dhak do aur khud bharo.
