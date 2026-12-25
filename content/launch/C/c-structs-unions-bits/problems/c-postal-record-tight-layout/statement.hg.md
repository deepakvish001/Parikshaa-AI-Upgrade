Post office har parcel ka ek record rakhta hai. Record mein `n` members hain, ek order mein likhe hue. Har member ka type aur count hai (count 1 se zyada ho to array). Office machine par `char` 1 byte, `short` 2, `int` 4 aur `double` 8 hai, aur har type apne size ke multiple par hi shuru hota hai.

Members order mein rakhe jaate hain, har ek pehli khaali jagah par jo uske type ko fit ho. Chhode gaye khaali bytes **padding** hain. Phir record ka size members ke sabse bade type size ke multiple tak upar round hota hai.

`Member m[]` ke liye **do functions likho**, jahan `Member` mein `name`, `align` (type ka size), `size` (`align` guna count) aur `offset` hain:

- `long long layout(Member m[], int n)` har `offset` set karta hai aur record ka size return karta hai.
- `void arrange(Member m[], int n)` members ka order badalta hai: **bada type size pehle**; barabar type size wale apne likhe order mein rahein.
