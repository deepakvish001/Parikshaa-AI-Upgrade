Ek trained image model ek saste phone par jaa raha hai. Uske ek convolution ke aas paas levelling layers hain jo ab sirf store kiye hue numbers use karti hain. Har picture par wo time aur memory leti hain. Un sab ko **ek** convolution se badlo jo har input par wahi output de.

**Levelling layer** jisme $C$ channels hain, har channel ke chaar numbers rakhti hai: `mean`, `var`, `gain`, `shift`. Channel $c$ ki har value $x$ ko wo ye banati hai

$$y = \text{gain}_c \cdot \frac{x - \text{mean}_c}{\sqrt{\text{var}_c + eps}} + \text{shift}_c$$

**Convolution** mein $C_{in}$ input channels, $C_{out}$ output channels aur $G$ groups hain. $G$ dono ko divide karta hai. Input channels kram se $G$ barabar blocks mein kaate jaate hain, aur output channels bhi; block $g$ ka output channel sirf block $g$ ke input channels dekhta hai. Isliye `weight` ka shape $(C_{out},\ C_{in} / G,\ H, W)$ hai, aur shape $(C_{in}, H, W)$ ki window $x$ ke liye, jahan $q = C_{in} / G$ aur $g$ output channel $o$ ka block hai:

$$\text{out}_o = \text{bias}_o + \sum_{j=0}^{q-1} \sum_{a, b} \text{weight}_{o,j,a,b} \cdot x_{g q + j,\ a,\ b}$$

Window picture par bina kisi padding ke chalti hai.

Model ka ye hissa hai: input channels par levelling layer `before` (**wo gayab ho sakti hai**), phir convolution (**uska bias gayab ho sakta hai**, tab wo 0 hai), phir output channels par levelling layer `after`, jo hamesha hoti hai.

**`fold_layers(weight, bias, groups, before, after, eps)` likho.** `bias` lambai $C_{out}$ ka array hai ya `None`. `after` ka shape $(4, C_{out})$ hai, rows `mean`, `var`, `gain`, `shift`; `before` bhi waisa hi hai $C_{in}$ columns ke saath, ya `None`. Naya weight return karo, purane wale ke shape mein, aur naya bias, lambai $C_{out}$ ka. Naye convolution mein groups utne hi hain. Inputs ko mat badalna.

Saboot ke liye function ke aas paas ka program ek di hui window ko **tumhare** convolution se bhi guzarta hai aur jo nikla wo print karta hai. Wo wahi hona chahiye jo teen layers deti hain.
