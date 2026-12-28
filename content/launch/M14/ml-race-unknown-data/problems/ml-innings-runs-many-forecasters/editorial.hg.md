## Samasya

**Kai asamaan models ke forecasts ko ek mein jodo, jab ho sakta hai kuch purane forecasts results haath mein rakh kar bane hon.**

```text
Input                               Output
1                                   173.921 127.594 123.065 200.695 194.919 164.472 191.441 134.267 117.782 156.868 170.146 133.698 153.095 150.507 150.281 130.995 167.304 157.784 197.575 131.411
4 0 50 20 5
171.3 168.9 122.9 168.0 160.0 161
183.4 183.8 146.7 186.7 162.3 189
174.7 181.0 106.7 180.6 170.3 174
128.3 134.3 106.2 136.4 153.8 132
175.2 174.7 148.4 174.8 163.3 182
214.2 210.0 112.8 208.1 161.6 187
155.3 155.6 99.9 155.7 154.2 145
180.3 171.0 89.7 170.5 155.8 146
159.7 163.0 94.1 165.1 155.0 141
128.8 136.2 105.3 138.8 155.4 130
155.7 148.8 151.9 150.2 167.2 183
133.6 131.2 96.3 131.6 152.7 128
163.9 172.7 139.0 170.1 171.8 193
118.6 115.5 98.9 113.5 152.1 116
131.6 135.1 114.4 134.5 157.8 142
175.7 174.7 117.3 175.5 163.4 169
197.3 188.3 124.4 187.1 168.2 186
166.7 161.2 104.7 158.8 168.5 172
171.3 171.5 109.6 171.6 162.3 158
153.0 151.5 101.6 151.1 157.5 148
167.2 166.6 137.8 167.3 154.4 157
189.5 184.9 121.1 187.1 167.4 186
170.1 180.3 131.2 180.6 165.1 180
133.9 134.9 140.3 135.7 155.9 154
177.5 180.4 168.7 179.8 173.4 212
204.0 198.4 128.6 196.0 154.1 176
108.1 109.3 87.5 109.9 161.7 121
191.7 189.1 149.1 189.4 157.2 184
143.1 146.9 122.9 149.8 144.1 122
131.0 137.2 128.0 134.8 156.8 145
149.7 145.6 89.0 143.8 148.7 119
186.7 181.2 125.3 180.9 170.3 194
177.2 176.6 135.4 178.2 165.1 174
141.8 139.1 129.1 139.8 158.4 149
177.2 171.2 129.9 170.7 167.9 177
174.6 180.3 137.1 181.1 161.5 180
148.4 145.5 134.3 146.2 165.2 167
166.3 169.4 186.7 171.6 179.3 232
190.4 193.6 143.8 194.1 164.1 192
165.8 162.4 135.9 162.6 155.3 163
177.5 174.0 159.4 176.5 167.2 201
169.1 163.3 164.4 166.2 172.9 202
153.4 149.2 111.9 152.2 169.5 164
166.1 161.0 135.7 158.6 164.1 173
198.4 205.2 164.3 203.4 163.1 202
181.6 183.9 138.5 183.7 157.4 179
184.9 177.9 147.5 177.5 171.0 194
150.2 153.4 100.8 152.7 144.5 124
152.2 163.0 138.2 161.3 159.9 160
231.7 226.8 127.4 225.8 162.0 208
164.7 173.3 147.9 171.8 158.4
143.2 141.8 115.0 140.3 146.8
117.4 121.3 97.0 121.8 156.4
212.4 208.8 123.2 208.8 169.4
198.2 196.8 114.7 196.5 172.4
166.5 165.4 127.0 167.6 159.2
186.1 187.9 129.4 188.2 169.2
153.5 145.2 87.6 143.3 157.0
109.5 118.2 76.9 119.1 160.5
158.3 162.0 117.7 161.8 159.0
163.5 160.3 126.7 159.3 164.6
151.4 150.2 122.2 151.5 145.7
159.5 162.5 104.4 164.1 160.0
169.3 169.2 124.8 169.1 149.9
145.2 143.7 133.8 149.0 154.8
137.2 138.2 89.4 137.5 157.9
164.9 148.9 112.1 148.6 168.8
179.4 172.8 109.3 172.6 157.0
197.5 196.2 125.8 192.5 171.4
131.8 140.7 98.2 139.4 156.0
```

Koi akela model sab kuch nahi dekhta, par pachaas purani innings par fit kiye weights hisson ko jod dete hain.

## Samasya samjho

- Lagataar ek si chook aur galat jhool ka kuch nuksaan nahi, jab weights aur constant fit ho jaayein.
- Ek idea ki copies ko ek hi weight baantna chahiye, warna wo idea kai baar gina jaata hai.
- Nayi innings ke forecasts bhi data hain, bina results ke bhi.

> **Note:** Purani innings ke andar imaandaar checking bhi nahi bachati. Leak wala model wahan har fold mein sabse achha hai, kyunki har fold mein wahi leak hai.

## Hal tak pahuncho

### Example 1: teen clerk aur ek jhaankne wala

Purane dino mein clerk P baaki ke andaaze se 2, 3 aur 1 units alag hai, naye dino mein 30, 25 aur 41. Clerk Q pehle 9, 7, 8 aur phir 8, 10, 7 alag hai. Average mein P 2 se 32 par jaata hai, Q 8 se lagbhag 8 par hi rehta hai. P hataya jaata hai, jabki uska purana error sabse chhota tha.

**Kyun ye example?** Isse dikhta hai ki badlaav maayne rakhta hai, purani chook ka size nahi.

### Brute force

Models ko do do karke lo: ek se doosre tak line, aur nayi innings par uski chook kitni badhti hai. Jis model ki chook zyadatar saathiyon ke saath badhe use chhodo, aur baaki ko blend karo. Ye mota tareeka hai, par aksar kaafi hai.

### Optimal

Har model ko baaki par halke shrink ke saath fit karo, purani aur nayi innings par mean squared chook lo aur bhaag do. Sabse bada ratio lagbhag 4 se upar ho to us model ko hatao aur phir shuru karo, kyunki leak wala un models ke ratio bhi bigaadta hai jo uspar tike hain. Phir asli runs ko bache models par fit karo, scale karke, constant aur chhoti penalty ke saath, jo copies ko aapas mein ladne nahi deti.

## Code likho

Input padho, `blend_runs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m^2 (n m^2 + m^3)) hai aur extra space O((n + q) m) hai.

Aam galti: Sirf purane error se weights chunna. Fit jitna sateek, cheat karne wale model par bharosa utna zyada.

**Gawahon ko tolne se pehle dekho ki har ek dono baar wahi kahani sunata hai.**
