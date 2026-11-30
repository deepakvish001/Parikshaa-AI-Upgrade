**"Meri machine par sahi jawab aaya, to code sahi hai."** C++ me undefined behaviour wala bug kismat se sahi jawab chhap sakta hai, jaise udaharan 2 me `h[4]` ne kiya. Kisi result par bharosa karne se pehle jaanch wala build chalao.

**"Mera Java `assert` pass ho gaya."** `-ea` ke bina wo kabhi chala hi nahi.

**"`./a > in.txt` input deta hai."** `>` likhta hai, aur usne abhi aapki input file khaali kar di. Padhna `<` hai.

**"Debug prints chhod sakta hoon, judge unhe ignore karega."** stdout par jo bhi hai wo aapke jawab ka hissa hai. Debug lines stderr par chhapo (`cerr`, `System.err`), ya hata do.
