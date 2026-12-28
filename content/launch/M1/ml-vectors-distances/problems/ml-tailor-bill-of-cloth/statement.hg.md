Ek darzi kai tarah ka kapda khareedta hai. Ek list mein har kapde ke **metres** hain aur doosri list mein, usi kram mein, har kapde ka **rate** hai, rupaye per metre mein. Jo tukda dukaan ko wapas jaata hai uske metres **negative** hote hain, aur uska paisa bill se ghat jaata hai.

Tay kram mein likhe numbers ki list ko **vector** kehte hain. Dono vectors ko jagah ke hisaab se multiply karo aur saare results jod do. Yahi ek number unka **dot product** hai, aur yahan wahi bill hai:

$$\text{bill} = m \cdot r = \sum_{i=1}^{n} m_i \, r_i$$

Yahan $m_i$ kapda number $i$ ke metres hai, $r_i$ uska rate, aur $n$ kapdon ki kism ki ginti.

**`cloth_bill(metres, rates)` likho.** Dono barabar lambai ke 1-D float arrays hain. Bill ko ek number ki tarah return karo. Jab wapas zyada jaaye aur aaye kam, to bill negative bhi ho sakta hai. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
