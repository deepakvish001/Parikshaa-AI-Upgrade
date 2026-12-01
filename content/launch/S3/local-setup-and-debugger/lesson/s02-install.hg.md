Aapko g++ aur Java Development Kit (JDK) chahiye, jo `javac` aur `java` deta hai. Versions har kuch mahine me badalte hain: neeche ke commands ko udaharan samjho, aur jab koi naam match na kare to us project ka official page dekho.

**Linux (Ubuntu ya Debian):**

```bash
sudo apt update
sudo apt install build-essential gdb default-jdk
```

`default-jdk` wo JDK laata hai jo aapki release suggest karti hai; `apt search openjdk` doosre versions dikhata hai.

**macOS:**

```bash
xcode-select --install
```

Ye Apple ke command line tools install karta hai. Jaal dhyan rakho: inka `g++` asal me Clang hai, Apple ki apni library ke saath. Normal code compile ho jaata hai, par `#include <bits/stdc++.h>` fail hota hai aur `-D_GLIBCXX_DEBUG` kuch nahi karta. Asli GCC ke liye Homebrew uske home page (`brew.sh`) se install karo aur chalao:

```bash
brew install gcc openjdk
```

Homebrew ke g++ ke naam me uska version hota hai, jaise `g++-15`. `brew info openjdk` wo extra step chhapta hai jisse macOS is Java ko dhoondh pata hai.

**Windows, tareeka 1: WSL.** WSL Windows ke andar asli Ubuntu chalata hai. Administrator wale PowerShell me `wsl --install` chalao, restart karo, Start menu se "Ubuntu" kholo aur Linux wale steps follow karo. Tab is chapter ki har cheez, sanitizers bhi, Linux jaisi chalti hai. Pakka na ho to yahi tareeka lo.

**Windows, tareeka 2: MSYS2.** MSYS2 uske home page (`msys2.org`) se install karo, "MSYS2 UCRT64" terminal kholo aur chalao:

```bash
pacman -S mingw-w64-ucrt-x86_64-gcc mingw-w64-ucrt-x86_64-gdb
```

`C:\msys64\ucrt64\bin` ko Windows PATH me jodo, taaki doosre terminals aur VS Code g++ dhoondh sakein. MSYS2 ke g++ me aksar AddressSanitizer nahi hota, to sanitizer flags ke liye WSL use karo. Windows par Java ke liye Eclipse Temurin jaisa JDK uske project page (`adoptium.net`) se install karo, ya `winget search Temurin` chala kar jo id dikhe us ke saath `winget install` chalao.

**Jaanch.** Naya terminal kholo aur chalao:

```bash
g++ --version
javac -version
java -version
```

"command not found" ka matlab program PATH par nahi hai: terminal dobara kholo, phir PATH setting dekho.
