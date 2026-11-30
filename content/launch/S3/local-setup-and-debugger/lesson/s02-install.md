You need g++ and a Java Development Kit (JDK), which gives you `javac` and `java`. Versions change every few months: treat the commands below as examples, and check each project's official page when a name does not match.

**Linux (Ubuntu or Debian):**

```bash
sudo apt update
sudo apt install build-essential gdb default-jdk
```

`default-jdk` brings the JDK your release recommends; `apt search openjdk` lists other versions.

**macOS:**

```bash
xcode-select --install
```

This installs Apple's command line tools. Watch the trap: the `g++` they give is really Clang with Apple's own library. Normal code compiles, but `#include <bits/stdc++.h>` fails and `-D_GLIBCXX_DEBUG` does nothing. For real GCC, install Homebrew from its home page (`brew.sh`) and run:

```bash
brew install gcc openjdk
```

Homebrew's g++ has its version in the name, such as `g++-15`. `brew info openjdk` prints the extra step that lets macOS find this Java.

**Windows, way 1: WSL.** WSL runs a real Ubuntu inside Windows. In PowerShell opened as administrator, run `wsl --install`, restart, open "Ubuntu" from the Start menu and follow the Linux steps. Everything in this chapter, sanitizers included, then works as on Linux. Pick this way if you are unsure.

**Windows, way 2: MSYS2.** Install MSYS2 from its home page (`msys2.org`), open the "MSYS2 UCRT64" terminal and run:

```bash
pacman -S mingw-w64-ucrt-x86_64-gcc mingw-w64-ucrt-x86_64-gdb
```

Add `C:\msys64\ucrt64\bin` to the Windows PATH, so other terminals and VS Code find g++. MSYS2's g++ usually has no AddressSanitizer, so use WSL for the sanitizer flags. For Java on Windows, install a JDK such as Eclipse Temurin from its project page (`adoptium.net`), or run `winget search Temurin` and `winget install` with the id it lists.

**Check.** Open a new terminal and run:

```bash
g++ --version
javac -version
java -version
```

"command not found" means the program is not on the PATH: reopen the terminal, then check the PATH setting.
