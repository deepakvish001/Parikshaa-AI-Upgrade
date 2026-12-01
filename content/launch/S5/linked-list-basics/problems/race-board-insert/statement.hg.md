Sainik School Satara ke sports day par 100 m race kai heats me hoti hai. Coach Fernandes poori race ka ek results board rakhte hain: sabse tez runner (sabse chhota time) sabse upar hai, aur neeche jaate hue times badhte hain. Times second ke sauve hisse me hain, isliye `1250` ka matlab 12.50 second.

Board par pehle se `n` runners hain, kram me. Phir baad ki heats ke runners **ek-ek karke** jode jaate hain. Har naya runner board me aise jaata hai ki times upar se neeche abhi bhi badhte rahein. Agar naye runner ka time board par pehle se maujood runners ke **barabar** hai, to naya runner **un sabke baad** jaata hai: jo board par pehle tha wo aage rehta hai.

**Har board ke liye, saare naye runners jodne ke baad bib numbers upar se neeche tak print karo.**

Board ko time ke hisaab se sorted ek singly linked list ki tarah rakho, jiska head sabse upar hai. Ek function `insertSorted(head, x)` likho (Python aur C me: `insert_sorted`) jo naye node `x` ko uski jagah jode aur **head lautaye**, jo tab badalta hai jab naya runner ab tak ka sabse tez ho.

Tum pointers ya references se asli nodes bana sakte ho, ya nodes ko arrays me rakh sakte ho (ek array pool): ek board ke runners input ke kram me nodes `1, 2, 3, …` hain, node `i` ka time `tm[i]` hai aur agla node `nxt[i]`, aur node `0` `nullptr` / `null` ka kaam karta hai.

> **Note:** Board khaali shuru ho sakta hai (`n = 0`). Naya runner sabse tez ho sakta hai (head badalta hai) ya sabse dheema (naya node aakhri node ke baad, end par jaata hai). Head ke aage ek **dummy** node dono ko sambhal leta hai.
