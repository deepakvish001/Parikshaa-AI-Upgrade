Kochi ka ek bus ticket app wahi purane payments par kai **alarm rules** aazmata hai. Ek rule raat ke payments par bajta hai, doosra naye phone par, waghera. Humein pata hai ki kaunse payments sach mein fraud the. Har rule kitna achha hai?

Ek rule ke liye teen cheezein gino:

- **rings**: payments jahan rule baja,
- **frauds**: payments jo sach mein fraud the,
- **caught**: payments jahan rule baja aur wo sach mein fraud tha.

Inse teen scores bante hain:

$$\text{precision} = \frac{\text{caught}}{\text{rings}} \qquad \text{recall} = \frac{\text{caught}}{\text{frauds}}$$

$$F_1 = \frac{2 \cdot \text{precision} \cdot \text{recall}}{\text{precision} + \text{recall}}$$

Precision batata hai ki alarm par kitna bharosa kar sakte ho. Recall batata hai ki kitna fraud pakda gaya. $F_1$ dono ko jodta hai, aur tabhi bada hota hai jab dono bade hon.

Jis score ka neeche wala number 0 ho, wo score **0** hai: us rule ki precision jo kabhi nahi bajta, recall jab koi fraud hi nahi, aur $F_1$ jab precision aur recall dono 0 hon.

**`alarm_report(alarms, truth)` likho.** `alarms` 0 aur 1 ki table hai: **har rule ki ek row** aur **har payment ka ek column**; 1 matlab rule baja. `truth` 0 aur 1 ka 1-D array hai, har payment ki ek value; 1 matlab fraud. Ek float table return karo jisme har rule ki ek row aur 3 columns hon: precision, recall, $F_1$. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur scores print karta hai.
